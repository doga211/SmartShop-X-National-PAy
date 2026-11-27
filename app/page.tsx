"use client";

import { useMemo, useState } from "react";

type Product = { id: number; name: string; category: string; price: number; stock: number; unit: string; icon: string };
type Sale = { id: string; item: string; qty: number; amount: number; status: string; time: string };
type PaymentTxn = { id: string; merchant: string; channel: string; amount: number; status: string; time: string };

const demoPayments: PaymentTxn[] = [
  { id: "NP-20841", merchant: "SmartShop Juba Central", channel: "Demo checkout", amount: 1500, status: "Successful (demo)", time: "11:42 AM" },
  { id: "NP-20840", merchant: "Konyo Konyo Merchant", channel: "QR simulation", amount: 750, status: "Pending (demo)", time: "11:36 AM" },
  { id: "NP-20839", merchant: "University Outlet", channel: "Wallet simulation", amount: 2500, status: "Failed (demo)", time: "11:21 AM" },
  { id: "NP-20838", merchant: "SmartShop Juba Central", channel: "Demo checkout", amount: 1000, status: "Successful (demo)", time: "10:58 AM" },
];

const initialProducts: Product[] = [
  { id: 1, name: "White Rice", category: "Grains", price: 500, stock: 248, unit: "kg", icon: "🌾" },
  { id: 2, name: "Sugar", category: "Staples", price: 500, stock: 186, unit: "kg", icon: "🧂" },
  { id: 3, name: "Cooking Oil", category: "Cooking", price: 500, stock: 94, unit: "bottle", icon: "🫗" },
  { id: 4, name: "Wheat Flour", category: "Grains", price: 500, stock: 132, unit: "kg", icon: "🌾" },
];

const initialSales: Sale[] = [
  { id: "SS-10482", item: "White Rice", qty: 2, amount: 1000, status: "Paid", time: "10:42 AM" },
  { id: "SS-10481", item: "Cooking Oil", qty: 1, amount: 500, status: "Paid", time: "10:36 AM" },
  { id: "SS-10480", item: "Sugar", qty: 2, amount: 1000, status: "Pending", time: "10:29 AM" },
  { id: "SS-10479", item: "Wheat Flour", qty: 1, amount: 500, status: "Paid", time: "10:15 AM" },
];

const navItems = [
  ["Overview", "▦"], ["Point of Sale", "▣"], ["Inventory", "▤"], ["Distribution", "⇄"],
  ["Customers", "♙"], ["Payments", "◈"], ["National Pay", "◎"], ["Merchants", "♧"], ["Settlements", "⇄"], ["Reports", "▥"], ["Settings", "⚙"],
];

const money = (n: number) => `SSP ${n.toLocaleString("en-US")}`;

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [selected, setSelected] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  const paidTotal = sales.filter(s => s.status === "Paid").reduce((sum, s) => sum + s.amount, 0);
  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const filteredProducts = useMemo(
    () => products.filter(p => p.name.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  );

  function completeDemoSale() {
    const product = products.find(p => p.id === selected);
    if (!product || qty < 1 || qty > product.stock) {
      setNotice("Choose an available item and a valid quantity.");
      return;
    }
    const saleId = `SS-${10500 + sales.length}`;
    setSales([{ id: saleId, item: product.name, qty, amount: product.price * qty, status: "Demo paid", time: "Just now" }, ...sales]);
    setProducts(products.map(p => p.id === product.id ? { ...p, stock: p.stock - qty } : p));
    setSelected(null);
    setQty(1);
    setNotice(`Demo sale ${saleId} recorded locally. No real payment was taken.`);
    setActive("Point of Sale");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div><strong>smartshop<span>.</span></strong><small>DIGITAL OPERATIONS</small></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace"><span className="workspace-dot" /> Juba Pilot <span className="chevron">⌄</span></div>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(([label, icon]) => (
            <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => { setActive(label); setNotice(""); }}>
              <span className="nav-icon">{icon}</span><span>{label}</span>
              {label === "Point of Sale" && <span className="nav-badge">POS</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card"><div className="support-icon">✦</div><strong>Need assistance?</strong><p>Contact your Smartshop system administrator.</p><button onClick={() => setNotice("Support request feature is a prototype placeholder.")}>Get support <span>→</span></button></div>
          <div className="user-card"><div className="avatar">AD</div><div><strong>Demo Administrator</strong><small>System operator</small></div><span className="more">•••</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Smartshop / <strong>{active}</strong></div>
          <div className="top-actions"><span className="environment"><i /> DEMO ENVIRONMENT</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You are all caught up.")}>♧<b /></button><div className="top-avatar">AD</div></div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div><div className="eyebrow">FRIDAY, 27 NOVEMBER 2026 · JUBA PILOT</div><h1>{active === "Overview" ? "Good afternoon, Administrator" : active}</h1><p className="subheading">{active === "Overview" ? "Here is what is happening across your Smartshop operations today." : `Manage and monitor ${active.toLowerCase()} for the Smartshop pilot.`}</p></div>
            <button className="outline-button" onClick={() => setNotice("Report export is a prototype placeholder.")}>⇩ <span>Export report</span></button>
          </div>

          {notice && <div className="notice"><span>ⓘ</span>{notice}<button onClick={() => setNotice("")}>×</button></div>}

          {active === "Overview" && <>
            <div className="metric-grid">
              <Metric label="Today's sales" value={money(paidTotal)} change="+8.4%" detail="vs. previous day" icon="↗" />
              <Metric label="Items in stock" value={totalUnits.toLocaleString()} change="Across 4 products" detail="Juba pilot outlet" icon="▤" />
              <Metric label="Transactions" value={String(sales.length + 126)} change="+12.6%" detail="Today across pilot" icon="▧" />
              <Metric label="Active outlets" value="03" change="All operational" detail="Juba distribution" icon="⌖" />
            </div>

            <div className="content-grid">
              <section className="panel sales-panel">
                <div className="panel-heading"><div><h2>Sales performance</h2><p>Daily transaction value · Demo data</p></div><button className="select-button" onClick={() => setNotice("Date-range filtering will be connected in the reporting module.")}>Last 7 days⌄</button></div>
                <div className="chart-summary"><strong>{money(paidTotal + 48250)}</strong><span className="positive">↗ 8.4%</span><small>Compared with previous period</small></div>
                <div className="chart">
                  <div className="y-labels"><span>8k</span><span>6k</span><span>4k</span><span>2k</span><span>0</span></div>
                  <div className="chart-plot">
                    <div className="grid-lines"><i/><i/><i/><i/><i/></div>
                    <svg viewBox="0 0 650 190" preserveAspectRatio="none" role="img" aria-label="Illustrative sales trend chart">
                      <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#16845b" stopOpacity=".20"/><stop offset="100%" stopColor="#16845b" stopOpacity="0"/></linearGradient></defs>
                      <path d="M0 148 C35 135 45 150 82 119 S130 125 162 103 S210 119 245 91 S285 105 325 77 S365 99 405 64 S455 83 485 48 S535 69 570 36 S620 52 650 18 L650 190 L0 190Z" fill="url(#area)"/>
                      <path d="M0 148 C35 135 45 150 82 119 S130 125 162 103 S210 119 245 91 S285 105 325 77 S365 99 405 64 S455 83 485 48 S535 69 570 36 S620 52 650 18" fill="none" stroke="#16845b" strokeWidth="3" strokeLinecap="round"/>
                      <circle cx="485" cy="48" r="5" fill="#fff" stroke="#16845b" strokeWidth="3"/>
                    </svg>
                    <div className="x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                  </div>
                </div>
              </section>

              <section className="panel stock-panel">
                <div className="panel-heading"><div><h2>Stock overview</h2><p>Current available quantities</p></div><button className="text-button" onClick={() => setActive("Inventory")}>View all →</button></div>
                <div className="stock-list">{products.map(p => <div className="stock-row" key={p.id}><div className="product-icon">{p.icon}</div><div className="stock-info"><strong>{p.name}</strong><small>{p.category}</small></div><div className="stock-quantity"><strong>{p.stock}</strong><small>{p.unit}</small></div><div className={`stock-status ${p.stock < 100 ? "low" : "healthy"}`}>{p.stock < 100 ? "Low stock" : "Healthy"}</div></div>)}</div>
                <div className="stock-footer"><span>Inventory status</span><strong>{products.filter(p => p.stock < 100).length} item(s) need attention</strong></div>
              </section>
            </div>

            <section className="panel transactions-panel">
              <div className="panel-heading"><div><h2>Recent transactions</h2><p>Latest activity from the Juba pilot outlet</p></div><button className="text-button" onClick={() => setActive("Payments")}>View transactions →</button></div>
              <TransactionTable sales={sales.slice(0, 5)} />
            </section>
          </>}

          {active === "Point of Sale" && <div className="pos-layout">
            <section className="panel pos-products"><div className="panel-heading"><div><h2>New sale</h2><p>Select a commodity to add to the transaction</p></div><span className="live-pill">● DEMO MODE</span></div>
              <input className="search-input" placeholder="Search commodities..." value={search} onChange={e => setSearch(e.target.value)} />
              <div className="product-grid">{filteredProducts.map(p => <button key={p.id} className={`product-card ${selected === p.id ? "chosen" : ""}`} onClick={() => setSelected(p.id)}><span className="large-product-icon">{p.icon}</span><strong>{p.name}</strong><small>{p.stock} {p.unit} available</small><b>{money(p.price)}</b></button>)}</div>
            </section>
            <section className="panel checkout-panel"><h2>Transaction summary</h2><p className="muted">Juba Pilot Outlet · Counter 01</p><div className="checkout-empty">{selected === null ? <><span>▣</span><strong>No item selected</strong><small>Select a commodity to begin.</small></> : <><span className="checkout-icon">{products.find(p => p.id === selected)?.icon}</span><strong>{products.find(p => p.id === selected)?.name}</strong><small>{money(products.find(p => p.id === selected)?.price || 0)} per unit</small><div className="quantity-control"><button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><strong>{qty}</strong><button onClick={() => setQty(Math.min(products.find(p => p.id === selected)?.stock || 1, qty + 1))}>+</button></div></>}</div>
              <div className="total-line"><span>Subtotal</span><strong>{money((products.find(p => p.id === selected)?.price || 0) * qty)}</strong></div><div className="total-line"><span>Payment method</span><strong>Demo / simulated</strong></div><div className="grand-total"><span>Total</span><strong>{money((products.find(p => p.id === selected)?.price || 0) * qty)}</strong></div><button className="primary-button full" disabled={selected === null} onClick={completeDemoSale}>Record demo sale →</button><small className="demo-disclaimer">This prototype does not charge customers or contact a payment provider.</small>
            </section>
          </div>}

          {active === "Inventory" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Commodity inventory</h2><p>Illustrative stock records for the Juba pilot</p></div><button className="primary-button" onClick={() => setNotice("Stock receiving workflow will be added in the next prototype iteration.")}>＋ Receive stock</button></div><div className="table-wrap"><table><thead><tr><th>COMMODITY</th><th>CATEGORY</th><th>UNIT PRICE</th><th>AVAILABLE</th><th>STATUS</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><span className="table-product">{p.icon} {p.name}</span></td><td>{p.category}</td><td>{money(p.price)}</td><td>{p.stock} {p.unit}</td><td><span className={`status ${p.stock < 100 ? "pending" : "paid"}`}>{p.stock < 100 ? "Low stock" : "Healthy"}</span></td></tr>)}</tbody></table></div></section>}

          {active === "Payments" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Payment and transaction records</h2><p>Demo transactions only — no real funds are processed</p></div><span className="live-pill">SIMULATED</span></div><TransactionTable sales={sales} /></section>}

          {active === "Distribution" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Distribution network</h2><p>Illustrative pilot outlet registry</p></div><button className="primary-button" onClick={() => setNotice("Outlet onboarding is planned for the next release.")}>＋ Add outlet</button></div><div className="outlet-grid">{[["Juba Central Market","Operational","124 transactions"],["University of Juba","Planned","Awaiting approval"],["Konyo Konyo Market","Operational","98 transactions"]].map(([name,status,meta])=><div className="outlet-card" key={name}><div className="outlet-symbol">⌖</div><div><strong>{name}</strong><small>{meta}</small></div><span className={`status ${status==="Operational"?"paid":"pending"}`}>{status}</span></div>)}</div></section>}

          {active === "National Pay" && <NationalPayDashboard onNotice={setNotice} />}
          {active === "Merchants" && <Placeholder title="Merchant services" description="Merchant onboarding, business verification, settlement preferences, payment acceptance channels and merchant support will be implemented after the partner and compliance model is approved." />}
          {active === "Settlements" && <Placeholder title="Settlement and reconciliation" description="Settlement batches, provider statements, fee calculations, exception handling and reconciliation will be built around verified provider records. No settlement is executed in this prototype." />}

          {active === "Customers" && <Placeholder title="Customer management" description="Customer registration, purchase eligibility and collection verification will be added after the pilot data model and privacy rules are approved." />}
          {active === "Reports" && <Placeholder title="Reports and analytics" description="This module will provide outlet performance, commodity distribution, subsidy utilization and reconciliation reports." />}
          {active === "Settings" && <Placeholder title="System settings" description="User roles, outlet configuration, product catalogues and audit settings will be managed here." />}
          <footer className="footer"><span>SMARTSHOP DIGITAL & NATIONAL PAY <b>·</b> PROTOTYPE v0.2</span><span>Illustrative data only · No real funds processed</span></footer>
        </div>
      </section>
    </main>
  );
}

function NationalPayDashboard({ onNotice }: { onNotice: (message: string) => void }) {
  const successful = demoPayments.filter(payment => payment.status.startsWith("Successful")).length;
  const demoVolume = demoPayments.filter(payment => payment.status.startsWith("Successful")).reduce((total, payment) => total + payment.amount, 0);
  return <>
    <div className="notice"><span>ⓘ</span>National Pay is operating in sandbox demonstration mode. Wallets, provider connections, government collections and real-money settlement are not enabled.</div>
    <div className="metric-grid">
      <Metric label="Demo payment volume" value={money(demoVolume)} change="Simulated only" detail="Successful demo records" icon="↗" />
      <Metric label="Demo transactions" value={String(demoPayments.length)} change="Illustrative records" detail="Not live provider data" icon="▧" />
      <Metric label="Successful demos" value={String(successful)} change="Sandbox status" detail="Not financial confirmation" icon="✓" />
      <Metric label="Connected providers" value="00" change="No integrations" detail="Partner onboarding pending" icon="◈" />
    </div>
    <section className="panel transactions-panel">
      <div className="panel-heading"><div><h2>Payment activity</h2><p>Illustrative transaction lifecycle records</p></div><span className="live-pill">SANDBOX ONLY</span></div>
      <div className="table-wrap"><table><thead><tr><th>REFERENCE</th><th>MERCHANT</th><th>CHANNEL</th><th>AMOUNT</th><th>TIME</th><th>STATUS</th></tr></thead><tbody>{demoPayments.map(payment => <tr key={payment.id}><td className="transaction-id">{payment.id}</td><td>{payment.merchant}</td><td>{payment.channel}</td><td>{money(payment.amount)}</td><td>{payment.time}</td><td><span className={`status ${payment.status.startsWith("Successful") ? "paid" : "pending"}`}>{payment.status}</span></td></tr>)}</tbody></table></div>
    </section>
    <div className="content-grid">
      <section className="panel stock-panel"><div className="panel-heading"><div><h2>Payment capabilities</h2><p>Planned modular services</p></div></div><div className="stock-list">{[["Merchant acceptance","Online checkout, QR and POS"],["Payment orchestration","Provider routing and verified callbacks"],["Wallet services","Only through authorized licensed partners"],["Settlements","Reconciliation and controlled payouts"]].map(([title,detail]) => <div className="stock-row" key={title}><div className="product-icon">◈</div><div className="stock-info"><strong>{title}</strong><small>{detail}</small></div><span className="status pending">Planned</span></div>)}</div></section>
      <section className="panel stock-panel"><div className="panel-heading"><div><h2>Launch controls</h2><p>Required before live payments</p></div></div><div className="stock-list">{["Licensed payment partner and signed agreement","Regulatory review and required authorization","Server-side provider verification and idempotency","Double-entry ledger and immutable audit trail","Refund, reversal and reconciliation controls"].map(item => <div className="stock-row" key={item}><div className="product-icon">✓</div><div className="stock-info"><strong>{item}</strong><small>Not yet verified for production</small></div></div>)}</div><button className="outline-button" onClick={() => onNotice("Live payment activation is intentionally disabled until regulatory, partner and security requirements are satisfied.")}>View launch requirements →</button></section>
    </div>
  </>;
}

function Metric({ label, value, change, detail, icon }: { label: string; value: string; change: string; detail: string; icon: string }) {
  return <section className="metric-card"><div className="metric-top"><span>{label}</span><i>{icon}</i></div><strong className="metric-value">{value}</strong><div className="metric-bottom"><b>{change}</b><span>{detail}</span></div></section>;
}

function TransactionTable({ sales }: { sales: Sale[] }) {
  return <div className="table-wrap"><table><thead><tr><th>TRANSACTION ID</th><th>COMMODITY</th><th>QUANTITY</th><th>AMOUNT</th><th>TIME</th><th>STATUS</th></tr></thead><tbody>{sales.map(s=><tr key={s.id}><td className="transaction-id">{s.id}</td><td>{s.item}</td><td>{s.qty}</td><td>{money(s.amount)}</td><td>{s.time}</td><td><span className={`status ${s.status === "Paid" || s.status === "Demo paid" ? "paid" : "pending"}`}>{s.status}</span></td></tr>)}</tbody></table></div>;
}

function Placeholder({ title, description }: { title: string; description: string }) {
  return <section className="panel placeholder"><div className="placeholder-icon">✦</div><h2>{title}</h2><p>{description}</p><span>PLANNED MODULE · PROTOTYPE</span></section>;
}
