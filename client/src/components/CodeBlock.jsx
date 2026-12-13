import React, { useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-bash';

export default function CodeBlock({ code = '', language = 'jsx' }) {
  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  return (
    <div className="relative rounded-xl border border-slate-800/80 bg-[#0d0f17] overflow-hidden">
      <pre className={`language-${language} !m-0 !p-4 overflow-x-auto text-[13px] leading-relaxed`}>
        <code ref={codeRef} className={`language-${language}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
