import React, { useState, useEffect, useRef } from 'react';
import { Modal } from '../Modal';
import { currentTheme, setTheme } from '../theme';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAlgorithmStore } from '../store/algorithmStore';
import { ALGORITHM_REGISTRY } from '../algorithms/types';
import { X, Terminal, CornerDownLeft, Trash2 } from 'lucide-react';

export function InteractiveConsole({ close }: { close: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    consoleLogs,
    addConsoleLog,
    clearConsoleLogs,
    selectedAlgo,
    setIsPlaying,
    nextStep,
    prevStep,
    resetPlayback,
    setSpeed,
    setInputArray,
  } = useAlgorithmStore();

  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState(() => consoleLogs.filter(log => log.type === 'input').slice(-50).map(log => log.text).reverse());
  const [historyIdx, setHistoryIdx] = useState(-1);

  const logsEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  const processCommand = (line: string) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    // Add to input logs
    addConsoleLog('input', trimmed);

    // Save to local history
    const nextHistory = [trimmed, ...history.filter(h => h !== trimmed)].slice(0, 50);
    setHistory(nextHistory);
    setHistoryIdx(-1);

    const parts = trimmed.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case 'help':
        addConsoleLog('system', 'Available Commands:');
        addConsoleLog('output', '  help                         - Show this help manual');
        addConsoleLog('output', '  list [category]              - List all algorithms (filter by category)');
        addConsoleLog('output', '  search <query>               - Search algorithms by name or tag');
        addConsoleLog('output', '  visualize <algo-id>          - Select and open algorithm visualizer');
        addConsoleLog('output', '  play                         - Start visualizer auto-playback');
        addConsoleLog('output', '  pause                        - Pause visualizer playback');
        addConsoleLog('output', '  next / step                  - Step forward exactly 1 step');
        addConsoleLog('output', '  prev / back                  - Step backward exactly 1 step');
        addConsoleLog('output', '  reset                        - Reset playback to step 0');
        addConsoleLog('output', '  speed <ms>                   - Set simulation speed delay in milliseconds');
        addConsoleLog('output', '  input <val1,val2,...>        - Update custom array inputs');
        addConsoleLog('output', '  theme <light|dark|toggle>    - View or toggle interface theme');
        addConsoleLog('output', '  clear                        - Clear terminal history output');
        addConsoleLog('output', '  exit / close                 - Close the interactive console drawer');
        break;

      case 'list': {
        const categoryFilter = args[0]?.toLowerCase();
        let listAlgos = ALGORITHM_REGISTRY;
        
        if (categoryFilter) {
          listAlgos = ALGORITHM_REGISTRY.filter(
            a => a.category.toLowerCase().includes(categoryFilter)
          );
        }

        if (listAlgos.length === 0) {
          addConsoleLog('error', `No algorithms found matching category "${categoryFilter}".`);
        } else {
          addConsoleLog('system', `Supported Algorithms (${listAlgos.length} items):`);
          listAlgos.forEach(a => {
            addConsoleLog(
              'output',
              `  • ${a.id.padEnd(25)} | ${a.name.padEnd(30)} [${a.category}]`
            );
          });
        }
        break;
      }

      case 'search': {
        if (args.length === 0) {
          addConsoleLog('error', 'Usage: search <query-text>');
          break;
        }
        const query = args.join(' ').toLowerCase();
        const results = ALGORITHM_REGISTRY.filter(
          a =>
            a.name.toLowerCase().includes(query) ||
            a.description.toLowerCase().includes(query) ||
            a.tags.some(t => t.toLowerCase().includes(query))
        );

        if (results.length === 0) {
          addConsoleLog('error', `No algorithms found matching "${query}".`);
        } else {
          addConsoleLog('system', `Search results for "${query}" (${results.length} found):`);
          results.forEach(a => {
            addConsoleLog('output', `  • ${a.id} - ${a.name} (${a.category})`);
          });
        }
        break;
      }

      case 'visualize':
      case 'run': {
        if (args.length === 0) {
          addConsoleLog('error', 'Usage: visualize <algo-id> (e.g. visualize binary-search)');
          break;
        }
        const id = args[0].toLowerCase();
        const algo = ALGORITHM_REGISTRY.find(a => a.id === id);

        if (!algo) {
          addConsoleLog('error', `Algorithm "${id}" not found. Type "list" to view all IDs.`);
        } else {
          addConsoleLog('system', `Loading ${algo.name} visualizer...`);
          navigate(`/visualize/${algo.id}`);
          close();
        }
        break;
      }

      case 'play':
        if (!selectedAlgo || !pathname.startsWith('/visualize/')) {
          addConsoleLog('error', 'No active algorithm visualizer loaded.');
        } else {
          setIsPlaying(true);
          addConsoleLog('system', 'Playback started.');
        }
        break;

      case 'pause':
        if (!selectedAlgo || !pathname.startsWith('/visualize/')) {
          addConsoleLog('error', 'No active algorithm visualizer loaded.');
        } else {
          setIsPlaying(false);
          addConsoleLog('system', 'Playback paused.');
        }
        break;

      case 'next':
      case 'step':
        if (!selectedAlgo || !pathname.startsWith('/visualize/')) {
          addConsoleLog('error', 'No active algorithm visualizer loaded.');
        } else {
          nextStep();
          addConsoleLog('system', 'Stepped forward.');
        }
        break;

      case 'prev':
      case 'back':
        if (!selectedAlgo || !pathname.startsWith('/visualize/')) {
          addConsoleLog('error', 'No active algorithm visualizer loaded.');
        } else {
          prevStep();
          addConsoleLog('system', 'Stepped backward.');
        }
        break;

      case 'reset':
        if (!selectedAlgo || !pathname.startsWith('/visualize/')) {
          addConsoleLog('error', 'No active algorithm visualizer loaded.');
        } else {
          resetPlayback();
          addConsoleLog('system', 'Playback reset to initial step.');
        }
        break;

      case 'speed': {
        if (args.length === 0) {
          addConsoleLog('error', 'Usage: speed <ms_delay> (e.g. speed 500)');
          break;
        }
        const ms = Number(args[0]);
        if (args.length !== 1 || !Number.isSafeInteger(ms) || ms < 1 || ms > 2147483647) {
          addConsoleLog('error', 'Enter a delay between 1 and 2147483647 milliseconds, using whole numbers.');
        } else {
          setSpeed(ms);
          addConsoleLog('system', `Playback speed set to ${ms}ms delay.`);
        }
        break;
      }

      case 'input': {
        if (args.length === 0) {
          addConsoleLog('error', 'Usage: input <num1,num2,...> or input [num1,num2,...]');
          break;
        }
        
        const cleaned = args.join(' ').replace(/^\[(.*)\]$/, '$1');
        const nums = cleaned
          .split(',')
          .map(n => /^\s*\d+\s*$/.test(n) ? Number(n) : NaN);

        if (!pathname.startsWith('/visualize/') || !setInputArray(nums)) {
          addConsoleLog('error', 'This input is unavailable or invalid. Check Edit input for the lesson requirements.');
        } else {
          addConsoleLog('system', `Custom array updated: [${nums.join(', ')}]`);
        }
        break;
      }

      case 'theme': {
        const option = args[0]?.toLowerCase();
        const theme = currentTheme();

        if (!option) {
          addConsoleLog('system', `Current theme: ${theme}`);
          break;
        }

        let target: 'dark' | 'light';
        if (option === 'toggle') {
          target = theme === 'dark' ? 'light' : 'dark';
        } else if (option === 'dark' || option === 'light') {
          target = option;
        } else {
          addConsoleLog('error', 'Usage: theme <light|dark|toggle>');
          break;
        }

        setTheme(target);
        addConsoleLog('system', `Theme set to ${target}.`);
        break;
      }

      case 'clear':
        setHistory([]);
        clearConsoleLogs();
        break;

      case 'exit':
      case 'close':
      case 'quit':
        close();
        break;

      default:
        addConsoleLog('error', `Unknown command "${command}". Type "help" for a list of available commands.`);
        break;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      processCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < history.length) {
          setHistoryIdx(nextIdx);
          setInputVal(history[nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx >= 0) {
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  return (
    <Modal title="Interactive console" className="console" close={close}>
      <section className="terminal">
        <header>
          <Terminal size={20}/><h2 className="card__title">Interactive console</h2>
          <button onClick={() => {clearConsoleLogs(); setHistory([]); setHistoryIdx(-1)}} aria-label="Clear logs" title="Clear logs"><Trash2 size={17}/></button>
          <button onClick={close} aria-label="Close console"><X size={19}/></button>
        </header>
        <div className="terminal-log" role="log">
          {consoleLogs.map((log, index) => (
            <div key={index} className={'log-' + log.type}>
              {log.type === 'input' && '› '}{log.text}
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
        <div className="terminal-entry">
          <span>›</span>
          <input data-initial-focus aria-label="Console command" type="text" value={inputVal}
            autoComplete="off" spellCheck={false} onChange={e => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown} placeholder="Type help for commands" />
          <CornerDownLeft size={16}/>
        </div>
      </section>
    </Modal>
  );
};
