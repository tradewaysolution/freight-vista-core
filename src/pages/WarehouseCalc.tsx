import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const fmt = (n: number) =>
  new Intl.NumberFormat('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .format(n).replace(/\u00a0|\u202f/g, ' ') + ' €';
const fmtUnit = (n: number) =>
  new Intl.NumberFormat('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 3 }).format(n) + ' €';
const fmtQty = (n: number) => new Intl.NumberFormat('uk-UA').format(n).replace(/\u00a0|\u202f/g, ' ');

const tier = (q: number) => (q >= 8000 ? 2 : q >= 1000 ? 1 : 0);
const tierLabel = ['до 999', '1 000–7 999', '8 000+'];

const num = (s: string) => Math.max(0, Math.floor(Number(s) || 0));

const WarehouseCalc: React.FC = () => {
  const [excise, setExcise] = useState('');
  const [gift, setGift] = useState('');
  const [labels, setLabels] = useState('');
  const [pallets, setPallets] = useState('');
  const [positions, setPositions] = useState('3');
  const [days, setDays] = useState('');
  const [print, setPrint] = useState(true);

  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    const prev = document.title;
    document.title = 'Калькулятор — TradeWay Solution';
    return () => { m.remove(); document.title = prev; };
  }, []);

  const r = useMemo(() => {
    const e = num(excise), g = Math.min(num(gift), e), reg = e - g;
    const l = num(labels), p = num(pallets), pos = num(positions), d = num(days);
    const lines: { name: string; qty: number; unit: number; sum: number; tier?: string }[] = [];
    if (e > 0) {
      const t = tier(e);
      const base = [0.3, 0.2, 0.16][t];
      if (reg > 0) {
        lines.push({ name: 'Акцизна марка', qty: reg, unit: base, sum: reg * base, tier: tierLabel[t] });
      }
      if (g > 0) {
        const unit = base + 0.15;
        lines.push({ name: 'Акцизна марка, подарункова упаковка', qty: g, unit, sum: g * unit, tier: tierLabel[t] });
      }
    }
    if (l > 0) {
      const t = tier(l);
      const withEx = Math.min(l, e), without = l - withEx;
      if (withEx > 0) {
        const unit = (print ? [0.155, 0.115, 0.1] : [0.12, 0.08, 0.065])[t];
        lines.push({ name: 'Контретикетки з акцизом' + (print ? ', з друком' : ', без друку'), qty: withEx, unit, sum: withEx * unit, tier: tierLabel[t] });
      }
      if (without > 0) {
        const unit = (print ? [0.22, 0.175, 0.155] : [0.18, 0.14, 0.12])[t];
        lines.push({ name: 'Контретикетки без акцизу' + (print ? ', з друком' : ', без друку'), qty: without, unit, sum: without * unit, tier: tierLabel[t] });
      }
    }
    const rawMarking = lines.reduce((s, x) => s + x.sum, 0);
    const minApplied = rawMarking > 0 && rawMarking < 50;
    const marking = minApplied ? 50 : rawMarking;
    const billDays = Math.max(0, d - 7);
    const storage = p * billDays * 0.5;
    const handling = (p > 0 || pos > 0) ? p * 9 + pos * 3.8 : 0;
    return { lines, marking, minApplied, handling, storage, p, pos, billDays, total: handling + marking + storage };
  }, [excise, gift, labels, pallets, positions, days, print]);

  const field = (id: string, label: string, v: string, set: (s: string) => void, hint?: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" inputMode="numeric" min={0} value={v} onChange={(e) => set(e.target.value)} placeholder="0" />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-background border-b border-border">
        <div className="container-tight flex items-center gap-4 h-16">
          <Link to="/"><Logo /></Link>
          <nav className="text-sm text-muted-foreground hidden sm:block">
            <Link to="/" className="hover:text-primary">TradeWay Solution</Link> / <span className="text-foreground font-medium">Калькулятор</span>
          </nav>
        </div>
      </header>
      <main className="container-tight py-8 md:py-12 max-w-3xl">
        <nav className="text-sm text-muted-foreground sm:hidden mb-4">
          <Link to="/" className="hover:text-primary">TradeWay Solution</Link> / <span className="text-foreground font-medium">Калькулятор</span>
        </nav>
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Калькулятор складських послуг</h1>
        <div className="bg-card rounded-lg border border-border p-5 md:p-6 shadow-card space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field('excise', 'Акцизні марки (пляшок)', excise, setExcise)}
            <div className="space-y-1.5">
              <Label htmlFor="gift">З них подарункових</Label>
              <Input id="gift" type="number" inputMode="numeric" min={0} value={gift} onChange={(e) => setGift(e.target.value)} placeholder="0" />
              <p className="text-xs text-muted-foreground">Індивідуальна або дерев'яна упаковка</p>
            </div>
            {field('labels', 'Контретикетки (пляшок)', labels, setLabels)}
            {field('pallets', 'Палет', pallets, setPallets, 'Приймання, відвантаження, зберігання')}
            {field('positions', 'Позицій (артикулів)', positions, setPositions, 'Різних товарів у поставці')}
            {field('days', 'Днів зберігання', days, setDays)}
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox checked={print} onCheckedChange={(c) => setPrint(c === true)} />
              <span className="text-sm">Друк контретикеток на нашій стороні</span>
            </label>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-5 md:p-6 shadow-card mt-6 space-y-3">
          {r.lines.map((x) => (
            <div key={x.name} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm border-b border-border pb-2">
              <div>
                <div className="font-medium">{x.name}</div>
                <div className="text-muted-foreground">{fmtQty(x.qty)} × {fmtUnit(x.unit)} · тариф {x.tier}</div>
              </div>
              <div className="font-semibold">{fmt(x.sum)}</div>
            </div>
          ))}
          {r.minApplied && (
            <p className="text-sm text-primary">Мінімальна вартість маркування — 50 € за поставку</p>
          )}
          {(r.p > 0 || r.pos > 0) && (
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm border-b border-border pb-2">
              <div>
                <div className="font-medium">Складська обробка</div>
                <div className="text-muted-foreground">{fmtQty(r.p)} пал. × 9,00 € + {fmtQty(r.pos)} поз. × 3,80 €</div>
              </div>
              <div className="font-semibold">{fmt(r.handling)}</div>
            </div>
          )}
          {r.p > 0 && (
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm border-b border-border pb-2">
              <div>
                <div className="font-medium">Зберігання</div>
                <div className="text-muted-foreground">{fmtQty(r.p)} палет × {r.billDays} дн. × 0,50 € (перші 7 днів безкоштовно)</div>
              </div>
              <div className="font-semibold">{fmt(r.storage)}</div>
            </div>
          )}
          <div className="pt-2">
            <div className="text-sm text-muted-foreground">Орієнтовно</div>
            <div className="text-4xl font-extrabold text-primary">{fmt(r.total)}</div>
            <p className="text-sm text-muted-foreground mt-2">Без перевезення, митного оформлення та документів (e-AD, EX). Повний розрахунок поставки — безкоштовно.</p>
            <Button asChild size="lg" className="mt-4 w-full sm:w-auto font-bold">
              <a href="mailto:elnur.yagubov@tradewaysolution.com">Отримати повний розрахунок</a>
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">Складська обробка — 9,00 € за палету + 3,80 € за позицію.</p>
      </main>
    </div>
  );
};

export default WarehouseCalc;
