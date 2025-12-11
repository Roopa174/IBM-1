export default function Logo() {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="h-7 w-7 flex items-center justify-center">
        <div className="relative h-4 w-4">
          <span className="absolute left-0 top-2 h-1 w-2 bg-emerald-500 rotate-45"></span>
          <span className="absolute left-2 top-1 h-1 w-2 bg-emerald-500 rotate-45"></span>
          <span className="absolute left-4 top-0 h-1 w-2 bg-emerald-500 rotate-45"></span>
        </div>
      </div>
      <span className="font-semibold text-sm">StockPro</span>
    </div>
  );
}
