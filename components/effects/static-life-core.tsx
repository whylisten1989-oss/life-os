export function StaticLifeCore({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "life-core-static compact" : "life-core-static"} role="img" aria-label="Life Core 静态降级视图">
      <span className="static-orbit orbit-one" /><span className="static-orbit orbit-two" />
      <span className="static-core" /><span className="static-glint" />
    </div>
  );
}
