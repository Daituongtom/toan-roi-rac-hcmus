import { useMemo, useState } from 'react';
import { buildHasseDivisibility } from '../math/relations.js';

// Interactive SVG Hasse Diagram supporting View Mode & Practice Edge-Drawing Mode
export function HasseSvg({
  elements,
  mode = 'view', // 'view' | 'practice'
  userEdges = [],
  onToggleEdge,
  gradeResult = null,
  highlightSpecial = true,
  compact = false,
}) {
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  const hasse = useMemo(() => buildHasseDivisibility(elements), [elements]);

  if (!hasse.elements.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 dark:border-zinc-700 p-6 text-center text-sm text-slate-500 dark:text-zinc-400">
        Nhập ít nhất 1 số nguyên dương để vẽ sơ đồ Hasse.
      </div>
    );
  }

  const edgeKey = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;

  const truthKeys = new Set(hasse.edges.map(([a, b]) => edgeKey(a, b)));
  const wrongKeys = new Set(
    (gradeResult?.wrong || []).map((w) => edgeKey(w.edge[0], w.edge[1]))
  );
  const missedKeys = new Set(
    (gradeResult?.missed || []).map(([a, b]) => edgeKey(a, b))
  );

  const edgesToRender = [];
  if (mode === 'view') {
    for (const [u, v] of hasse.edges) {
      edgesToRender.push({ u, v, kind: 'truth' });
    }
  } else {
    for (const [u, v] of userEdges) {
      const k = edgeKey(u, v);
      let kind = 'user';
      if (gradeResult) {
        kind = wrongKeys.has(k) ? 'wrong' : truthKeys.has(k) ? 'correct' : 'user';
      }
      edgesToRender.push({ u, v, kind });
    }
    if (gradeResult) {
      for (const [u, v] of gradeResult.missed) {
        if (missedKeys.has(edgeKey(u, v))) {
          edgesToRender.push({ u, v, kind: 'missed' });
        }
      }
    }
  }

  const handleNodeClick = (val) => {
    if (mode !== 'practice' || !onToggleEdge) return;
    if (selectedNode === null) {
      setSelectedNode(val);
    } else if (selectedNode === val) {
      setSelectedNode(null);
    } else {
      onToggleEdge(selectedNode, val);
      setSelectedNode(null);
    }
  };

  const getNodeStyle = (val) => {
    const isMin = hasse.min === val;
    const isMax = hasse.max === val;
    const isMinimal = hasse.minimal.includes(val);
    const isMaximal = hasse.maximal.includes(val);

    if (mode === 'practice' && selectedNode === val) {
      return {
        fill: 'fill-indigo-600 dark:fill-indigo-500',
        stroke: 'stroke-indigo-300 dark:stroke-indigo-200',
        text: 'fill-white',
        ring: true,
      };
    }

    if (highlightSpecial && mode === 'view') {
      if (isMin || isMax) {
        return {
          fill: isMin
            ? 'fill-emerald-600 dark:fill-emerald-500'
            : 'fill-amber-500 dark:fill-amber-400',
          stroke: isMin
            ? 'stroke-emerald-200 dark:stroke-emerald-300'
            : 'stroke-amber-200 dark:stroke-amber-200',
          text: isMin ? 'fill-white' : 'fill-slate-950',
          ring: true,
        };
      }
      if (isMinimal) {
        return {
          fill: 'fill-emerald-100 dark:fill-emerald-950',
          stroke: 'stroke-emerald-600 dark:stroke-emerald-400',
          text: 'fill-emerald-900 dark:fill-emerald-200',
          ring: false,
        };
      }
      if (isMaximal) {
        return {
          fill: 'fill-amber-100 dark:fill-amber-950',
          stroke: 'stroke-amber-600 dark:stroke-amber-400',
          text: 'fill-amber-900 dark:fill-amber-200',
          ring: false,
        };
      }
    }

    return {
      fill: 'fill-white dark:fill-zinc-900',
      stroke: 'stroke-slate-500 dark:stroke-zinc-500',
      text: 'fill-slate-900 dark:fill-zinc-100',
      ring: false,
    };
  };

  const radius = compact ? 18 : 21;

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-3">
      {mode === 'practice' && (
        <p className="mb-2 text-xs text-slate-600 dark:text-zinc-400">
          {selectedNode !== null
            ? `Đang chọn đỉnh ${selectedNode}. Click đỉnh thứ 2 để nối/bỏ cạnh trội trực tiếp.`
            : 'Click lần lượt 2 đỉnh để vẽ hoặc xóa cạnh nối trội trực tiếp.'}
        </p>
      )}
      <svg
        viewBox={`0 0 ${hasse.width} ${hasse.height}`}
        className={`mx-auto block w-full ${compact ? 'max-h-[260px]' : 'max-h-[380px]'}`}
        role="img"
        aria-label="Sơ đồ Hasse"
      >
        {/* Edges */}
        {edgesToRender.map(({ u, v, kind }, idx) => {
          const p1 = hasse.positions[u];
          const p2 = hasse.positions[v];
          if (!p1 || !p2) return null;
          const isHot =
            hoveredNode !== null && (hoveredNode === u || hoveredNode === v);
          let strokeClass = 'stroke-slate-400 dark:stroke-zinc-600';
          let strokeWidth = 2;
          let dash = undefined;

          if (kind === 'truth' && isHot) {
            strokeClass = 'stroke-indigo-600 dark:stroke-indigo-400';
            strokeWidth = 3;
          } else if (kind === 'user') {
            strokeClass = 'stroke-indigo-500 dark:stroke-indigo-400';
            strokeWidth = 2.5;
          } else if (kind === 'correct') {
            strokeClass = 'stroke-emerald-600 dark:stroke-emerald-400';
            strokeWidth = 3;
          } else if (kind === 'wrong') {
            strokeClass = 'stroke-rose-600 dark:stroke-rose-400';
            strokeWidth = 3;
            dash = '6 4';
          } else if (kind === 'missed') {
            strokeClass = 'stroke-amber-500 dark:stroke-amber-400';
            strokeWidth = 2.5;
            dash = '4 4';
          }

          return (
            <line
              key={`${u}-${v}-${kind}-${idx}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              className={`${strokeClass} transition-all duration-150`}
              strokeWidth={strokeWidth}
              strokeDasharray={dash}
              strokeLinecap="round"
            />
          );
        })}

        {/* Nodes */}
        {hasse.elements.map((val) => {
          const pos = hasse.positions[val];
          if (!pos) return null;
          const st = getNodeStyle(val);
          const isMin = hasse.min === val;
          const isMax = hasse.max === val;
          return (
            <g
              key={val}
              transform={`translate(${pos.x}, ${pos.y})`}
              className={mode === 'practice' ? 'cursor-pointer' : 'cursor-default'}
              onClick={() => handleNodeClick(val)}
              onMouseEnter={() => setHoveredNode(val)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {st.ring && (
                <circle
                  r={radius + 5}
                  className="fill-none stroke-indigo-500/40 dark:stroke-indigo-400/50"
                  strokeWidth={2}
                />
              )}
              <circle
                r={radius}
                className={`${st.fill} ${st.stroke} transition-colors duration-150`}
                strokeWidth={2.2}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                className={`${st.text} select-none text-[13px] font-bold`}
              >
                {val}
              </text>
              {highlightSpecial && mode === 'view' && (isMin || isMax) && (
                <text
                  textAnchor="middle"
                  y={isMax ? -radius - 9 : radius + 14}
                  className={
                    isMax
                      ? 'fill-amber-600 dark:fill-amber-400 text-[10px] font-bold'
                      : 'fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold'
                  }
                >
                  {isMax ? 'MAX' : 'MIN'}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {highlightSpecial && mode === 'view' && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-600 bg-emerald-100 dark:bg-emerald-950" />
            Tối tiểu (đặc = Min)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-amber-500 bg-amber-100 dark:bg-amber-950" />
            Tối đại (đặc = Max)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-slate-400 bg-white dark:bg-zinc-900" />
            Trung gian
          </span>
        </div>
      )}
    </div>
  );
}
