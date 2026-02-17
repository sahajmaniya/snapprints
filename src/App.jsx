import React, { useMemo, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

/** Pricing per print */
const PRICE_TABLE = { "4x6": 0.29, "5x7": 0.49, A4: 0.99 };

function formatMoney(amount) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

/* ---------- Reusable UI ---------- */
function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Header />
      <main className="mx-auto w-full max-w-5xl px-4 py-10">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-900 text-white shadow-sm">
            <span className="text-sm font-semibold">SP</span>
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight">SnapPrints</div>
            <div className="text-xs text-zinc-500">Online photo printing</div>
          </div>
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/product">Products</NavLink>
          <NavLink to="/upload">Upload</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ to, children }) {
  return (
    <Link
      to={to}
      className="rounded-xl px-3 py-2 text-sm text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-900"
    >
      {children}
    </Link>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-100">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6 text-xs text-zinc-500">
        <span>© {new Date().getFullYear()} SnapPrints</span>
        <span>Minimal demo UI • No real payments processed</span>
      </div>
    </footer>
  );
}

function Card({ title, subtitle, children, right }) {
  return (
    <section className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.25)]">
      {(title || subtitle || right) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {title && <h2 className="text-lg font-semibold">{title}</h2>}
            {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

function Button({ children, onClick, type = "button", variant = "primary", disabled }) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed";
  const styles = {
    primary: "bg-zinc-900 text-white shadow-sm hover:bg-zinc-800 active:translate-y-[1px]",
    secondary:
      "bg-zinc-50 text-zinc-900 border border-zinc-100 shadow-sm hover:bg-zinc-100 active:translate-y-[1px]",
    ghost: "text-zinc-700 hover:bg-zinc-50",
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles[variant]}`} disabled={disabled}>
      {children}
    </button>
  );
}

function Field({ label, children }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-zinc-600">{label}</span>
      {children}
    </label>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={`w-full rounded-2xl border border-zinc-100 bg-white px-3 py-2 text-sm shadow-sm outline-none placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100 ${
        props.className || ""
      }`}
    />
  );
}

function Select(props) {
  return (
    <select
      {...props}
      className={`w-full rounded-2xl border border-zinc-100 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100 ${
        props.className || ""
      }`}
    />
  );
}

function Divider({ label }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-zinc-100" />
      {label && <div className="text-xs text-zinc-400">{label}</div>}
      <div className="h-px flex-1 bg-zinc-100" />
    </div>
  );
}

function Bullet() {
  return <span className="mt-2 inline-block h-2 w-2 flex-none rounded-full bg-zinc-300" />;
}

/* ---------- Pages ---------- */
function Home() {
  const nav = useNavigate();
  return (
    <AppShell>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Print your favorite moments — clean, fast, and beautifully simple.
          </h1>
          <p className="text-sm leading-6 text-zinc-600">
            SnapPrints turns your photos into premium prints in a few clicks. Choose a size, upload your images, and checkout.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => nav("/upload")}>Upload Photos</Button>
            <Link to="/product">
              <Button variant="secondary">Explore Print Sizes</Button>
            </Link>
          </div>
          <div className="text-xs text-zinc-500">White background • Soft shadows • Rounded UI</div>
        </div>

        <Card title="Hero" subtitle="Minimal hero image placeholder">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-100 bg-gradient-to-br from-zinc-50 to-white">
            <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_20%_20%,rgba(0,0,0,0.08),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(0,0,0,0.06),transparent_35%),radial-gradient(circle_at_60%_80%,rgba(0,0,0,0.05),transparent_45%)]" />
            <div className="relative grid place-items-center p-12 sm:p-16">
              <div className="rounded-3xl border border-zinc-100 bg-white/80 px-5 py-4 text-center shadow-sm">
                <div className="text-sm font-medium">Your photos, printed</div>
                <div className="mt-1 text-xs text-zinc-500">Crisp • Matte • Ready to frame</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Divider label="How it works" />
      <div className="grid gap-4 sm:grid-cols-3">
        <MiniStep n="1" title="Pick size" text="Choose 4x6, 5x7, or A4." />
        <MiniStep n="2" title="Upload" text="Select photos and preview instantly." />
        <MiniStep n="3" title="Checkout" text="Review, pay (mock), and confirm." />
      </div>
    </AppShell>
  );
}

function MiniStep({ n, title, text }) {
  return (
    <div className="rounded-3xl border border-zinc-100 bg-white p-5 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-50 text-sm font-semibold text-zinc-800 shadow-sm">
          {n}
        </div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="text-xs text-zinc-500">{text}</div>
        </div>
      </div>
    </div>
  );
}

function ProductPage({ size, setSize, quantity, setQuantity, photosCount, onAddToCart }) {
  const unitPrice = PRICE_TABLE[size];
  const subtotal = useMemo(() => unitPrice * quantity, [unitPrice, quantity]);

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Print Options" subtitle="Choose a size, quantity, and see pricing update automatically.">
          <div className="grid gap-4">
            <Field label="Print size">
              <Select value={size} onChange={(e) => setSize(e.target.value)}>
                <option value="4x6">4x6</option>
                <option value="5x7">5x7</option>
                <option value="A4">A4</option>
              </Select>
            </Field>

            <Field label="Quantity">
              <div className="flex items-center gap-2">
                <Button variant="secondary" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  −
                </Button>
                <Input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value || 1)))}
                />
                <Button variant="secondary" onClick={() => setQuantity(quantity + 1)}>
                  +
                </Button>
              </div>
              <div className="mt-2 text-xs text-zinc-500">Tip: upload photos first for accurate order preview.</div>
            </Field>

            <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-600">Unit price</span>
                <span className="font-medium">{formatMoney(unitPrice)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-zinc-600">Subtotal</span>
                <span className="font-semibold">{formatMoney(subtotal)}</span>
              </div>
              <div className="mt-2 text-xs text-zinc-500">
                Photos uploaded: <span className="font-medium">{photosCount}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Link to="/upload">
                <Button variant="secondary">Upload Photos</Button>
              </Link>
              <Button onClick={onAddToCart} disabled={quantity < 1}>
                Add to Cart
              </Button>
            </div>
          </div>
        </Card>

        <Card title="What you get" subtitle="Minimal packaging, premium print quality.">
          <ul className="space-y-3 text-sm text-zinc-700">
            <li className="flex gap-3">
              <Bullet />
              <span>Thick paper stock with a clean matte finish.</span>
            </li>
            <li className="flex gap-3">
              <Bullet />
              <span>Trim-accurate sizing and consistent color output.</span>
            </li>
            <li className="flex gap-3">
              <Bullet />
              <span>Fast turnaround (demo UI only).</span>
            </li>
          </ul>
          <Divider />
          <div className="rounded-3xl border border-zinc-100 bg-white p-5 shadow-sm">
            <div className="text-xs text-zinc-500">Popular choice</div>
            <div className="mt-1 text-base font-semibold">4x6 prints</div>
            <div className="mt-1 text-sm text-zinc-600">Great for everyday moments and albums.</div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function UploadPage({ photos, setPhotos, onDone }) {
  const [dragActive, setDragActive] = useState(false);

  function addFiles(files) {
    if (!files) return;
    const incoming = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 24);
    const next = incoming.map((file) => ({ id: uid(), name: file.name, file, url: URL.createObjectURL(file) }));
    setPhotos([...photos, ...next]);
  }

  function removePhoto(id) {
    const p = photos.find((x) => x.id === id);
    if (p) URL.revokeObjectURL(p.url);
    setPhotos(photos.filter((x) => x.id !== id));
  }

  function clearAll() {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
  }

  return (
    <AppShell>
      <div className="grid gap-6">
        <Card
          title="Upload Photos"
          subtitle="Select image files and preview them before checkout."
          right={
            <div className="flex gap-2">
              <Button variant="ghost" onClick={clearAll} disabled={!photos.length}>
                Clear
              </Button>
              <Link to="/product">
                <Button variant="secondary">Back to Products</Button>
              </Link>
            </div>
          }
        >
          <div
            className={`rounded-3xl border border-dashed p-6 transition ${
              dragActive ? "border-zinc-300 bg-zinc-50" : "border-zinc-200 bg-white"
            }`}
            onDragEnter={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragActive(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              addFiles(e.dataTransfer.files);
            }}
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-3xl bg-zinc-50 shadow-sm">
                <span className="text-xl">📷</span>
              </div>
              <div>
                <div className="text-sm font-semibold">Drag & drop images</div>
                <div className="text-xs text-zinc-500">or choose files from your device (JPG/PNG/WebP).</div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <label className="cursor-pointer">
                  <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} />
                  <span className="inline-flex items-center justify-center rounded-2xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-zinc-800 active:translate-y-[1px]">
                    Choose Files
                  </span>
                </label>
                <Link to="/cart">
                  <Button variant="secondary" disabled={!photos.length}>
                    Go to Cart
                  </Button>
                </Link>
              </div>
              <div className="text-xs text-zinc-400">Up to 24 images per selection (demo limit).</div>
            </div>
          </div>
        </Card>

        <Card
          title={`Preview (${photos.length})`}
          subtitle={photos.length ? "Remove photos you don't want to print." : "Your selected photos will appear here."}
          right={
            <Button variant="primary" onClick={onDone} disabled={!photos.length}>
              Done
            </Button>
          }
        >
          {!photos.length ? (
            <div className="rounded-3xl border border-zinc-100 bg-zinc-50 p-8 text-center text-sm text-zinc-500">
              No photos selected.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p) => (
                <div key={p.id} className="group overflow-hidden rounded-3xl border border-zinc-100 bg-white shadow-sm">
                  <div className="aspect-[4/3] overflow-hidden bg-zinc-50">
                    <img src={p.url} alt={p.name} className="h-full w-full object-cover transition group-hover:scale-[1.02]" />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-zinc-800">{p.name}</div>
                      <div className="text-[11px] text-zinc-400">Image</div>
                    </div>
                    <Button variant="secondary" onClick={() => removePhoto(p.id)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </AppShell>
  );
}

function CartCheckoutPage({ cart, photosCount, checkout, setCheckout, onPlaceOrder, onEditProduct }) {
  const hasCart = !!cart;
  const subtotal = cart ? cart.unitPrice * cart.quantity : 0;
  const shipping = cart && cart.quantity > 0 ? 3.99 : 0;
  const total = subtotal + shipping;

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card
          title="Cart & Checkout"
          subtitle="Review your order, enter delivery address, and pay (mock)."
          right={
            <div className="flex gap-2">
              <Button variant="secondary" onClick={onEditProduct}>
                Edit
              </Button>
              <Link to="/upload">
                <Button variant="secondary">Photos</Button>
              </Link>
            </div>
          }
        >
          {!hasCart ? (
            <div className="rounded-3xl border border-zinc-100 bg-zinc-50 p-8 text-center">
              <div className="text-sm font-semibold">Your cart is empty</div>
              <div className="mt-1 text-sm text-zinc-600">Choose a print size and quantity to begin.</div>
              <div className="mt-4">
                <Link to="/product">
                  <Button>Go to Products</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              <div className="rounded-3xl border border-zinc-100 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold">Prints</div>
                    <div className="mt-1 text-sm text-zinc-600">
                      Size: <span className="font-medium">{cart.size}</span>
                      <span className="mx-2 text-zinc-300">•</span>
                      Quantity: <span className="font-medium">{cart.quantity}</span>
                    </div>
                    <div className="mt-1 text-xs text-zinc-500">
                      Photos selected: <span className="font-medium">{photosCount}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-zinc-500">Subtotal</div>
                    <div className="text-base font-semibold">{formatMoney(subtotal)}</div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-zinc-100 bg-zinc-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Shipping</span>
                  <span className="font-medium">{formatMoney(shipping)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Total</span>
                  <span className="text-base font-semibold">{formatMoney(total)}</span>
                </div>
              </div>

              <div className="text-xs text-zinc-500">
                Payment buttons below are UI-only. For real payments, connect Stripe/Razorpay server-side.
              </div>
            </div>
          )}
        </Card>

        <Card title="Delivery details" subtitle="Where should we send your prints?">
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              onPlaceOrder();
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name">
                <Input value={checkout.fullName} onChange={(e) => setCheckout({ ...checkout, fullName: e.target.value })} placeholder="Jane Doe" required />
              </Field>
              <Field label="Email">
                <Input value={checkout.email} onChange={(e) => setCheckout({ ...checkout, email: e.target.value })} placeholder="jane@example.com" type="email" required />
              </Field>
              <Field label="Phone">
                <Input value={checkout.phone} onChange={(e) => setCheckout({ ...checkout, phone: e.target.value })} placeholder="+1 555 0100" />
              </Field>
              <Field label="Country">
                <Input value={checkout.country} onChange={(e) => setCheckout({ ...checkout, country: e.target.value })} placeholder="United States" required />
              </Field>
            </div>

            <Field label="Address line 1">
              <Input value={checkout.address1} onChange={(e) => setCheckout({ ...checkout, address1: e.target.value })} placeholder="123 Market Street" required />
            </Field>
            <Field label="Address line 2 (optional)">
              <Input value={checkout.address2} onChange={(e) => setCheckout({ ...checkout, address2: e.target.value })} placeholder="Apt, suite, etc." />
            </Field>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="City">
                <Input value={checkout.city} onChange={(e) => setCheckout({ ...checkout, city: e.target.value })} placeholder="San Francisco" required />
              </Field>
              <Field label="State">
                <Input value={checkout.state} onChange={(e) => setCheckout({ ...checkout, state: e.target.value })} placeholder="CA" required />
              </Field>
              <Field label="ZIP">
                <Input value={checkout.zip} onChange={(e) => setCheckout({ ...checkout, zip: e.target.value })} placeholder="94103" required />
              </Field>
            </div>

            <Divider label="Payment" />

            <div className="grid gap-3">
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between rounded-3xl border border-zinc-100 bg-white p-4 shadow-sm">
                  <div>
                    <div className="text-sm font-semibold">Stripe</div>
                    <div className="text-xs text-zinc-500">Card payments</div>
                  </div>
                  <input type="radio" name="payment" checked={checkout.paymentProvider === "stripe"} onChange={() => setCheckout({ ...checkout, paymentProvider: "stripe" })} />
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-3xl border border-zinc-100 bg-white p-4 shadow-sm">
                  <div>
                    <div className="text-sm font-semibold">Razorpay</div>
                    <div className="text-xs text-zinc-500">UPI / Wallets</div>
                  </div>
                  <input type="radio" name="payment" checked={checkout.paymentProvider === "razorpay"} onChange={() => setCheckout({ ...checkout, paymentProvider: "razorpay" })} />
                </label>
              </div>

              <Button type="submit" disabled={!cart || photosCount === 0}>
                {cart ? `Pay ${formatMoney(total)} (mock)` : "Add items to cart"}
              </Button>

              {photosCount === 0 && <div className="text-xs text-amber-700">Upload at least one photo to place an order.</div>}
            </div>
          </form>
        </Card>
      </div>
    </AppShell>
  );
}

function ConfirmationPage({ orderId }) {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <Card title="Order confirmed" subtitle="Thanks for choosing SnapPrints.">
          <div className="grid gap-4">
            <div className="rounded-3xl border border-zinc-100 bg-zinc-50 p-5">
              <div className="text-xs text-zinc-500">Order ID</div>
              <div className="mt-1 font-mono text-sm font-semibold">{orderId}</div>
            </div>

            <div className="text-sm text-zinc-700">Your prints are in the queue. You’ll get an update when they ship.</div>

            <div className="flex flex-wrap gap-3">
              <Link to="/">
                <Button>Back to Home</Button>
              </Link>
              <Link to="/upload">
                <Button variant="secondary">Upload more photos</Button>
              </Link>
            </div>

            <div className="text-xs text-zinc-500">
              This is a UI demo. To accept real payments, add a backend to create Stripe Checkout Sessions or Razorpay Orders.
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

/* ---------- App (state) ---------- */
export default function App() {
  const navigate = useNavigate();

  const [size, setSize] = useState("4x6");
  const [quantity, setQuantity] = useState(10);
  const [photos, setPhotos] = useState([]);
  const [cart, setCart] = useState(null);
  const [orderId, setOrderId] = useState("");

  const [checkout, setCheckout] = useState({
    fullName: "",
    email: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    paymentProvider: "stripe",
  });

  const unitPrice = PRICE_TABLE[size] ?? 0;

  function addToCart() {
    setCart({ size, quantity, unitPrice, photosCount: photos.length });
    navigate("/cart");
  }

  function placeOrder() {
    if (!cart) return navigate("/product");
    if (photos.length === 0) return navigate("/upload");

    const id = `SP-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.random()
      .toString(16)
      .slice(2, 8)
      .toUpperCase()}`;
    setOrderId(id);
    navigate("/confirmation");
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/product"
        element={
          <ProductPage
            size={size}
            setSize={setSize}
            quantity={quantity}
            setQuantity={setQuantity}
            photosCount={photos.length}
            onAddToCart={addToCart}
          />
        }
      />
      <Route path="/upload" element={<UploadPage photos={photos} setPhotos={setPhotos} onDone={() => navigate("/product")} />} />
      <Route
        path="/cart"
        element={
          <CartCheckoutPage
            cart={cart}
            photosCount={photos.length}
            checkout={checkout}
            setCheckout={setCheckout}
            onPlaceOrder={placeOrder}
            onEditProduct={() => navigate("/product")}
          />
        }
      />
      <Route path="/confirmation" element={<ConfirmationPage orderId={orderId || "SP-—"} />} />
      <Route
        path="*"
        element={
          <AppShell>
            <Card title="Not found" subtitle="That page doesn’t exist.">
              <Link to="/">
                <Button>Go home</Button>
              </Link>
            </Card>
          </AppShell>
        }
      />
    </Routes>
  );
}
