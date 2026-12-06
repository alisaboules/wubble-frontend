'use client';

import { CheckResult } from '@/types/check';
import { useEffect, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type Props = { results: CheckResult[]; from: number; to: number };

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return mobile;
}

export function ResponseChart({ results, from, to }: Props) {
  const mobile = useIsMobile();

  const points = results
    .filter((r) => r.outcome !== 'Error')
    .map((r) => ({ time: Date.parse(r.completedAt), ms: Math.round(r.durationMs) }))
    .sort((a, b) => a.time - b.time);

  if (points.length === 0)
    return <p className="flex h-52 items-center justify-center md:h-64">За этот период данных нет.</p>;

  const long = to - from > 86_400_000;

  const label = (t: number) =>
    new Date(t).toLocaleString('ru-RU', {
      ...(long ? { day: '2-digit', month: '2-digit' } : {}),
      hour: '2-digit',
      minute: '2-digit',
    });

  const axisLabel = (t: number) =>
    mobile && long
      ? new Date(t).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })
      : label(t);

  const tickStyle = { fill: 'var(--foreground)', fontSize: mobile ? 11 : 14 };

  return (
    <div className="h-52 w-full md:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points} margin={{ top: 5, right: mobile ? 12 : 5, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--foreground)" strokeDasharray="3 3" opacity={0.7} />
          <XAxis
            tick={tickStyle}
            dataKey="time"
            type="number"
            domain={[from, to]}
            tickFormatter={axisLabel}
            minTickGap={mobile ? 40 : 30}
          />
          <YAxis tick={tickStyle} width={mobile ? 38 : 48} />
          <Tooltip
            labelFormatter={(t) => label(Number(t))}
            formatter={(v) => [`${v} мс`, 'Время ответа']}
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '10px 14px',
            }}
            labelStyle={{
              color: 'var(--gpurple)',
              fontSize: '12px',
              marginBottom: '4px',
              fontWeight: 700,
            }}
            itemStyle={{
              color: 'var(--foreground)',
              fontSize: '13px',
              fontWeight: 500,
            }}
            cursor={{ stroke: 'var(--foreground)', strokeOpacity: 0.2 }}
          />
          <Line
            dataKey="ms"
            stroke="#5b57ee"
            strokeWidth={2}
            dot={points.length < 50}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}