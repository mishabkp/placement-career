import type { TestCase } from '../data/codeChallenges';

export interface ConsoleLog {
  id: string;
  type: 'log' | 'warn' | 'error' | 'info';
  message: string;
  time: string;
}

export interface TestResult {
  testCaseId: number;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  runtimeMs: number;
  error?: string;
  logs: string[];
  isHidden?: boolean;
}

export interface ExecutionReport {
  success: boolean;
  totalPassed: number;
  totalCases: number;
  results: TestResult[];
  consoleLogs: ConsoleLog[];
  totalRuntimeMs: number;
  errorMessage?: string;
}

const EXECUTION_TIMEOUT_MS = 2500;
const PYODIDE_LOAD_TIMEOUT_MS = 25000;

function makeLog(type: ConsoleLog['type'], message: string): ConsoleLog {
  return {
    id: Math.random().toString(36).substring(2, 9),
    type,
    message,
    time: new Date().toLocaleTimeString(),
  };
}

function formatOutput(val: unknown): string {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (typeof val === 'string') return `"${val}"`;
  if (typeof val === 'object') {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return String(val);
}

// ─── JavaScript Sandboxed Web Worker Runner ──────────────────────────────────

const JS_WORKER_SOURCE = `
function isDeepEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!isDeepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (!keysB.includes(key) || !isDeepEqual(a[key], b[key])) return false;
    }
    return true;
  }
  return false;
}

function formatVal(val) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (typeof val === 'string') return '"' + val + '"';
  if (typeof val === 'object') {
    try { return JSON.stringify(val); } catch { return String(val); }
  }
  return String(val);
}

self.onmessage = function(e) {
  const { mode, userCode, functionName, testCases, customInputString } = e.data;
  const consoleLogs = [];
  const startTime = performance.now();

  const addLog = (type, args) => {
    const msg = args.map((arg) => {
      if (typeof arg === 'object') {
        try { return JSON.stringify(arg, null, 2); } catch { return String(arg); }
      }
      return String(arg);
    }).join(' ');
    consoleLogs.push({ type, message: msg });
  };

  const sandboxConsole = {
    log: (...args) => addLog('log', args),
    warn: (...args) => addLog('warn', args),
    error: (...args) => addLog('error', args),
    info: (...args) => addLog('info', args),
  };

  try {
    const wrappedCode = '"use strict";\\n' + userCode +
      '\\nif (typeof ' + functionName + ' === "function") { return ' + functionName + '; }' +
      '\\nthrow new Error("Function \\'' + functionName + '\\' is not defined. Please check your function signature.");';

    const factory = new Function('console', wrappedCode);
    const userFunc = factory(sandboxConsole);

    if (mode === 'custom') {
      let parsedArgs = [];
      try {
        parsedArgs = new Function('return [' + customInputString + '];')();
      } catch {
        throw new Error('Failed to parse custom input: "' + customInputString + '". Use comma-separated valid JS/JSON values (e.g. [2, 7, 11, 15], 9).');
      }
      const result = userFunc(...parsedArgs);
      const runtimeMs = Math.round((performance.now() - startTime) * 100) / 100;
      self.postMessage({ ok: true, output: formatVal(result), runtimeMs, consoleLogs });
      return;
    }

    let allPassed = true;
    const results = [];
    for (const tc of testCases) {
      const caseStart = performance.now();
      try {
        const inputArgs = JSON.parse(JSON.stringify(tc.rawInput));
        const result = userFunc(...inputArgs);
        const runtimeMs = Math.round((performance.now() - caseStart) * 100) / 100;
        const passed = isDeepEqual(result, tc.rawExpected);
        if (!passed) allPassed = false;
        results.push({
          testCaseId: tc.id,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: formatVal(result),
          passed,
          runtimeMs,
          logs: [],
          isHidden: tc.isHidden,
        });
      } catch (err) {
        allPassed = false;
        const msg = err && err.message ? err.message : String(err);
        results.push({
          testCaseId: tc.id,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: 'Runtime Error',
          passed: false,
          runtimeMs: Math.round((performance.now() - caseStart) * 100) / 100,
          error: msg,
          logs: [],
          isHidden: tc.isHidden,
        });
        addLog('error', ['Test Case #' + tc.id + ' Error: ' + msg]);
      }
    }

    const totalRuntimeMs = Math.round((performance.now() - startTime) * 100) / 100;
    const totalPassed = results.filter((r) => r.passed).length;
    self.postMessage({
      ok: true,
      report: {
        success: allPassed,
        totalPassed,
        totalCases: testCases.length,
        results,
        consoleLogs,
        totalRuntimeMs,
      },
    });
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    addLog('error', ['Compilation / Syntax Error: ' + msg]);
    const totalRuntimeMs = Math.round((performance.now() - startTime) * 100) / 100;
    self.postMessage({
      ok: false,
      error: msg,
      consoleLogs,
      totalRuntimeMs,
    });
  }
};
`;

function runInJsWorker(payload: Record<string, unknown>): Promise<any> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([JS_WORKER_SOURCE], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      reject(new Error(`Time Limit Exceeded (${EXECUTION_TIMEOUT_MS}ms): Possible infinite loop.`));
    }, EXECUTION_TIMEOUT_MS);

    worker.onmessage = (event) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(event.data);
    };

    worker.onerror = (err) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      reject(new Error(err.message || 'Worker execution error'));
    };

    worker.postMessage(payload);
  });
}

export async function runJavaScriptCode(
  userCode: string,
  functionName: string,
  testCases: TestCase[]
): Promise<ExecutionReport> {
  try {
    const data = await runInJsWorker({
      mode: 'tests',
      userCode,
      functionName,
      testCases,
    });

    const mappedLogs: ConsoleLog[] = (data.consoleLogs || []).map((l: any) =>
      makeLog(l.type || 'log', l.message || '')
    );

    if (data.ok && data.report) {
      return {
        ...data.report,
        consoleLogs: mappedLogs,
      };
    }

    const errMsg = data.error || 'Compilation / Syntax Error';
    return {
      success: false,
      totalPassed: 0,
      totalCases: testCases.length,
      results: testCases.map((tc) => ({
        testCaseId: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: 'Compilation Error',
        passed: false,
        runtimeMs: 0,
        error: errMsg,
        logs: [],
        isHidden: tc.isHidden,
      })),
      consoleLogs: mappedLogs,
      totalRuntimeMs: data.totalRuntimeMs || 0,
      errorMessage: errMsg,
    };
  } catch (err: any) {
    const msg = err?.message || String(err);
    return {
      success: false,
      totalPassed: 0,
      totalCases: testCases.length,
      results: testCases.map((tc) => ({
        testCaseId: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: 'Time Limit / Runtime Error',
        passed: false,
        runtimeMs: EXECUTION_TIMEOUT_MS,
        error: msg,
        logs: [],
        isHidden: tc.isHidden,
      })),
      consoleLogs: [makeLog('error', msg)],
      totalRuntimeMs: EXECUTION_TIMEOUT_MS,
      errorMessage: msg,
    };
  }
}

export async function runCustomInput(
  userCode: string,
  functionName: string,
  customInputString: string
): Promise<{ output: string; runtimeMs: number; error?: string; logs: ConsoleLog[] }> {
  try {
    const data = await runInJsWorker({
      mode: 'custom',
      userCode,
      functionName,
      customInputString,
    });

    const logs: ConsoleLog[] = (data.consoleLogs || []).map((l: any) =>
      makeLog(l.type || 'log', l.message || '')
    );

    if (data.ok) {
      return {
        output: data.output,
        runtimeMs: data.runtimeMs,
        logs,
      };
    }

    return {
      output: 'Execution Error',
      runtimeMs: data.totalRuntimeMs || 0,
      error: data.error,
      logs,
    };
  } catch (err: any) {
    const msg = err?.message || String(err);
    return {
      output: 'Execution Error',
      runtimeMs: EXECUTION_TIMEOUT_MS,
      error: msg,
      logs: [makeLog('error', msg)],
    };
  }
}

// ─── Python Real WebAssembly Runner (Pyodide in Web Worker) ─────────────────

const PYTHON_WORKER_SOURCE = `
let pyodideReadyPromise = null;

async function getPyodide() {
  if (!pyodideReadyPromise) {
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js');
    pyodideReadyPromise = loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/'
    });
  }
  return pyodideReadyPromise;
}

self.onmessage = async function(e) {
  const { mode, userCode, functionName, testCases, customInputString } = e.data;
  const startTime = performance.now();

  try {
    const pyodide = await getPyodide();
    self.postMessage({ ready: true });

    const payloadJson = JSON.stringify({
      mode,
      userCode,
      functionName,
      testCases: testCases || [],
      customInputString: customInputString || ''
    });

    pyodide.globals.set('_PP_PAYLOAD', payloadJson);

    const runnerScript = [
      'import ast, io, json, sys, time, traceback',
      '_payload = json.loads(_PP_PAYLOAD)',
      '_mode = _payload["mode"]',
      '_user_code = _payload["userCode"]',
      '_fn_name = _payload["functionName"]',
      '_test_cases = _payload["testCases"]',
      '_custom_str = _payload["customInputString"]',
      '_logs = []',
      'class _Cap(io.StringIO):',
      '    def __init__(self, kind):',
      '        super().__init__()',
      '        self.kind = kind',
      '    def write(self, s):',
      '        if s and s != "\\n":',
      '            _logs.append({"type": self.kind, "message": s.rstrip("\\n")})',
      '        return len(s)',
      '_old_out, _old_err = sys.stdout, sys.stderr',
      'sys.stdout = _Cap("log")',
      'sys.stderr = _Cap("error")',
      'def _strict_eq(a, b):',
      '    if isinstance(a, bool) or isinstance(b, bool):',
      '        return type(a) is type(b) and a == b',
      '    if isinstance(a, list) and isinstance(b, list):',
      '        return len(a) == len(b) and all(_strict_eq(x, y) for x, y in zip(a, b))',
      '    return a == b',
      'def _fmt(v):',
      '    if v is None: return "null"',
      '    try: return json.dumps(v)',
      '    except Exception: return repr(v)',
      '_resp = None',
      'try:',
      '    _ns = {}',
      '    exec(compile(_user_code, "<solution.py>", "exec"), _ns)',
      '    _fn = _ns.get(_fn_name)',
      '    if not callable(_fn):',
      '        raise NameError(f"Function \'{_fn_name}\' is not defined. Check your function signature.")',
      '    if _mode == "custom":',
      '        _t0 = time.perf_counter()',
      '        try:',
      '            _args = ast.literal_eval(f"[{_custom_str}]")',
      '        except Exception:',
      '            _args = json.loads(f"[{_custom_str}]")',
      '        _res = _fn(*_args)',
      '        _ms = round((time.perf_counter() - _t0) * 1000, 2)',
      '        _resp = {"ok": True, "output": _fmt(_res), "runtimeMs": _ms, "consoleLogs": _logs}',
      '    else:',
      '        _results = []',
      '        _all_ok = True',
      '        for _tc in _test_cases:',
      '            _t0 = time.perf_counter()',
      '            try:',
      '                _args = json.loads(json.dumps(_tc["rawInput"]))',
      '                _res = _fn(*_args)',
      '                _ms = round((time.perf_counter() - _t0) * 1000, 2)',
      '                _passed = _strict_eq(_res, _tc["rawExpected"])',
      '                if not _passed: _all_ok = False',
      '                _results.append({',
      '                    "testCaseId": _tc["id"],',
      '                    "input": _tc["input"],',
      '                    "expectedOutput": _tc["expectedOutput"],',
      '                    "actualOutput": _fmt(_res),',
      '                    "passed": _passed,',
      '                    "runtimeMs": _ms,',
      '                    "logs": [],',
      '                    "isHidden": _tc.get("isHidden", False),',
      '                })',
      '            except Exception as _ex:',
      '                _all_ok = False',
      '                _ms = round((time.perf_counter() - _t0) * 1000, 2)',
      '                _err_msg = f"{type(_ex).__name__}: {_ex}"',
      '                _logs.append({"type": "error", "message": f"Test Case #{_tc[\'id\']} Error: {_err_msg}"})',
      '                _results.append({',
      '                    "testCaseId": _tc["id"],',
      '                    "input": _tc["input"],',
      '                    "expectedOutput": _tc["expectedOutput"],',
      '                    "actualOutput": "Runtime Error",',
      '                    "passed": False,',
      '                    "runtimeMs": _ms,',
      '                    "error": _err_msg,',
      '                    "logs": [],',
      '                    "isHidden": _tc.get("isHidden", False),',
      '                })',
      '        _total_passed = sum(1 for _r in _results if _r["passed"])',
      '        _resp = {"ok": True, "report": {"success": _all_ok, "totalPassed": _total_passed, "totalCases": len(_test_cases), "results": _results, "consoleLogs": _logs}}',
      'except Exception as _top_ex:',
      '    _err_msg = f"{type(_top_ex).__name__}: {_top_ex}"',
      '    _logs.append({"type": "error", "message": _err_msg})',
      '    _resp = {"ok": False, "error": _err_msg, "consoleLogs": _logs}',
      'finally:',
      '    sys.stdout, sys.stderr = _old_out, _old_err',
      'json.dumps(_resp)'
    ].join('\\n');

    const rawJson = await pyodide.runPythonAsync(runnerScript);
    const parsed = JSON.parse(rawJson);
    const totalRuntimeMs = Math.round((performance.now() - startTime) * 100) / 100;
    if (parsed.report) {
      parsed.report.totalRuntimeMs = totalRuntimeMs;
    } else {
      parsed.totalRuntimeMs = totalRuntimeMs;
    }
    self.postMessage(parsed);
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    self.postMessage({
      ok: false,
      pyodideLoadError: true,
      error: msg,
      consoleLogs: [{ type: 'error', message: msg }],
      totalRuntimeMs: Math.round((performance.now() - startTime) * 100) / 100,
    });
  }
};
`;

let sharedPyWorker: Worker | null = null;
let sharedPyWorkerUrl: string | null = null;
let pyodideEverLoaded = false;

function getOrCreatePyWorker(): Worker {
  if (!sharedPyWorker) {
    const blob = new Blob([PYTHON_WORKER_SOURCE], { type: 'application/javascript' });
    sharedPyWorkerUrl = URL.createObjectURL(blob);
    sharedPyWorker = new Worker(sharedPyWorkerUrl);
  }
  return sharedPyWorker;
}

function resetPyWorker() {
  if (sharedPyWorker) {
    sharedPyWorker.terminate();
    sharedPyWorker = null;
  }
  if (sharedPyWorkerUrl) {
    URL.revokeObjectURL(sharedPyWorkerUrl);
    sharedPyWorkerUrl = null;
  }
  pyodideEverLoaded = false;
}

function runInPythonWorker(payload: Record<string, unknown>): Promise<any> {
  return new Promise((resolve, reject) => {
    const worker = getOrCreatePyWorker();
    let executionTimer: number | null = null;
    let loadTimer: number | null = null;

    const cleanupTimers = () => {
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      if (executionTimer !== null) window.clearTimeout(executionTimer);
    };

    const startExecTimer = () => {
      executionTimer = window.setTimeout(() => {
        cleanupTimers();
        resetPyWorker();
        reject(new Error(`Time Limit Exceeded (${EXECUTION_TIMEOUT_MS}ms): Possible infinite loop.`));
      }, EXECUTION_TIMEOUT_MS);
    };

    if (pyodideEverLoaded) {
      startExecTimer();
    } else {
      loadTimer = window.setTimeout(() => {
        cleanupTimers();
        resetPyWorker();
        reject(new Error('PYODIDE_LOAD_TIMEOUT'));
      }, PYODIDE_LOAD_TIMEOUT_MS);
    }

    worker.onmessage = (event) => {
      if (event.data && event.data.ready) {
        pyodideEverLoaded = true;
        if (loadTimer !== null) {
          window.clearTimeout(loadTimer);
          loadTimer = null;
        }
        if (executionTimer === null) {
          startExecTimer();
        }
        return;
      }
      cleanupTimers();
      worker.onmessage = null;
      worker.onerror = null;
      resolve(event.data);
    };

    worker.onerror = (err) => {
      cleanupTimers();
      resetPyWorker();
      reject(new Error(err.message || 'PYODIDE_WORKER_ERROR'));
    };

    worker.postMessage(payload);
  });
}

export async function runPythonCode(
  userCode: string,
  functionName: string,
  testCases: TestCase[]
): Promise<ExecutionReport> {
  const data = await runInPythonWorker({
    mode: 'tests',
    userCode,
    functionName,
    testCases,
  });

  if (data.pyodideLoadError) {
    throw new Error(data.error || 'PYODIDE_LOAD_ERROR');
  }

  const mappedLogs: ConsoleLog[] = (data.consoleLogs || []).map((l: any) =>
    makeLog(l.type || 'log', l.message || '')
  );

  if (data.ok && data.report) {
    return {
      ...data.report,
      consoleLogs: mappedLogs,
    };
  }

  const errMsg = data.error || 'Python Syntax / Runtime Error';
  return {
    success: false,
    totalPassed: 0,
    totalCases: testCases.length,
    results: testCases.map((tc) => ({
      testCaseId: tc.id,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: 'Syntax / Runtime Error',
      passed: false,
      runtimeMs: 0,
      error: errMsg,
      logs: [],
      isHidden: tc.isHidden,
    })),
    consoleLogs: mappedLogs,
    totalRuntimeMs: data.totalRuntimeMs || 0,
    errorMessage: errMsg,
  };
}

export async function runPythonCustomInput(
  userCode: string,
  functionName: string,
  customInputString: string
): Promise<{ output: string; runtimeMs: number; error?: string; logs: ConsoleLog[] }> {
  const data = await runInPythonWorker({
    mode: 'custom',
    userCode,
    functionName,
    customInputString,
  });

  if (data.pyodideLoadError) {
    throw new Error(data.error || 'PYODIDE_LOAD_ERROR');
  }

  const logs: ConsoleLog[] = (data.consoleLogs || []).map((l: any) =>
    makeLog(l.type || 'log', l.message || '')
  );

  if (data.ok) {
    return {
      output: data.output,
      runtimeMs: data.runtimeMs,
      logs,
    };
  }

  return {
    output: 'Execution Error',
    runtimeMs: data.totalRuntimeMs || 0,
    error: data.error,
    logs,
  };
}

export { formatOutput };
