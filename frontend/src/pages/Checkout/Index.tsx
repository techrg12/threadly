import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import ControlledInput from "../../common/ControlledInput";
import OrderSummary from "../../common/OrderSummary";
import { checkoutSchema, type CheckoutValues } from "../../schemas/CheckoutSchema";
import useAuthStore from "../../stores/AuthStore";
import useCartStore from "../../stores/CartStore";
import useOrderStore from "../../stores/OrderStore";
import { formatPrice, getTotals } from "../../utils/Pricing";

const CheckoutPage = () => {
  const { items, promo, clear } = useCartStore((state) => state);
  const user = useAuthStore((state) => state.user);
  const addOrder = useOrderStore((state) => state.addOrder);
  const [orderId, setOrderId] = useState("");
  const { control, handleSubmit, formState: { errors } } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { first_name: "", last_name: "", email: user?.email ?? "", address: "", city: "", zip: "" },
  });

  const placeOrder = (values: CheckoutValues) => {
    const id = `SC-${Date.now().toString(36).toUpperCase()}`;
    addOrder({
      id,
      placedAt: new Date().toISOString(),
      items,
      total: getTotals(items, promo).total,
      name: `${values.first_name} ${values.last_name}`,
      address: `${values.address}, ${values.city} ${values.zip}`,
    });
    clear();
    setOrderId(id);
    window.scrollTo({ top: 0 });
  };

  if (orderId) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-extrabold text-black">Order placed!</h1>
        <p className="mt-3 text-neutral-500">Order number: <b>{orderId}</b></p>
        <p className="mt-1 text-sm text-neutral-500">This is a demo, so no payment was taken and nothing will ship.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/orders" className="rounded-full bg-black px-8 py-3 text-white">View orders</Link>
          <Link to="/shop" className="rounded-full border border-black px-8 py-3 text-black">Continue shopping</Link>
        </div>
      </Container>
    );
  }

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const field = (name: keyof CheckoutValues, label: string, type = "text") => (
    <div className="w-full">
      <ControlledInput name={name} control={control} errors={errors} label={label} type={type} placeholder={label} />
    </div>
  );

  return (
    <Container className="mb-20 mt-6">
      <Breadcrumbs current="Checkout" />
      <h1 className="mb-6 text-[32px] font-bold text-black md:text-[40px]">Checkout</h1>
      <form onSubmit={handleSubmit(placeOrder)} noValidate className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex h-fit flex-col gap-4 rounded-[20px] border border-black/10 px-4 py-6 lg:col-span-7">
          <h2 className="text-[24px] font-bold text-black">Billing Details</h2>
          <div className="flex flex-col gap-4 sm:flex-row">{field("first_name", "First Name")}{field("last_name", "Last Name")}</div>
          {field("email", "Email Address", "email")}
          {field("address", "Address")}
          <div className="flex flex-col gap-4 sm:flex-row">{field("city", "City")}{field("zip", "Zip Code")}</div>
          <p className="text-sm text-neutral-500">Payment method: Cash on delivery (demo).</p>
        </div>

        <div className="h-fit rounded-[20px] border border-black/10 px-4 py-6 lg:col-span-5">
          <h2 className="mb-6 text-[24px] font-bold text-black">Your Order</h2>
          <ul className="mb-6 flex max-h-[300px] flex-col gap-4 overflow-y-auto border-b border-black/10 pb-6">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3 text-sm">
                <img src={item.image} alt={item.title} className="h-12 w-12 rounded object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-black">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.size} · Qty: {item.count}</p>
                </div>
                <span className="font-medium">{formatPrice(item.price * item.count)}</span>
              </li>
            ))}
          </ul>
          <OrderSummary>
            <button type="submit" className="mt-6 h-12 w-full cursor-pointer rounded-full bg-black text-white">Place Order</button>
          </OrderSummary>
        </div>
      </form>
    </Container>
  );
};

export default CheckoutPage;
