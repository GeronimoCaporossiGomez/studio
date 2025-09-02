export function Payments() {
  const paymentMethods = [
    { name: "Visa", icon: <VisaIcon /> },
    { name: "Mastercard", icon: <MastercardIcon /> },
    { name: "American Express", icon: <AmexIcon /> },
    { name: "PayPal", icon: <PayPalIcon /> },
    { name: "Apple Pay", icon: <ApplePayIcon /> },
    { name: "Google Pay", icon: <GooglePayIcon /> },
  ];

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">All Major Payment Methods Accepted</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We support a wide range of payment options to make your life easier.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 items-center justify-center gap-6 py-12 sm:grid-cols-3 lg:grid-cols-6">
          {paymentMethods.map((method) => (
            <div key={method.name} className="flex justify-center" title={method.name}>
              {method.icon}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const VisaIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto fill-current text-foreground"><title>Visa</title><path d="M19.2.62H8.88C2.858.62 0 2.241 0 5.618c0 2.922 2.08 4.237 4.16 4.965.96.353 1.412.75 1.412 1.226 0 .794-.918 1.153-1.883 1.153-1.435 0-2.423-.377-3.223-.729l-.518-1.93-3.67.94c.353 1.765 2.117 2.636 4.118 2.636 4.47 0 7.035-2.235 7.035-5.364 0-2.212-.964-3.67-3.835-4.87-.823-.494-1.553-.847-1.553-1.341 0-.447.541-.918 1.647-.918 1.012 0 2.024.329 2.612.612l.47 1.835 3.553-.894c-.424-1.953-2.14-2.824-3.929-2.824zM24 20.002h-3.412l-5.012-13.789h3.765l3.153 10.518L24.6 6.213h3.435l-5.035 13.789z"/></svg>;
const MastercardIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto fill-current text-foreground"><title>Mastercard</title><circle cx="7.2" cy="12" r="7.2"/><path d="M16.8 12a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4zm0 0a7.2 7.2 0 1 0 0 14.4 7.2 7.2 0 0 0 0-14.4z"/></svg>;
const AmexIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto fill-current text-foreground"><title>American Express</title><path d="M22.186 6.804H1.814v10.39h20.372V6.804zM8.11 14.93H3.016l-1.12-2.772h5.093l1.12 2.772zm6.273 0h-5.093l-1.12-2.772h5.093l1.12 2.772zm6.273 0h-5.093l-1.12-2.772h5.093l1.12 2.772z"/></svg>;
const PayPalIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto fill-current text-foreground"><title>PayPal</title><path d="M7.784 22.153c.69 0 1.36-.09 2.008-.275 6.02-1.748 8.44-7.447 7.02-13.43-1.1-4.66-5.12-8.008-9.98-8.447C.714-.447-3.95 5.244 1.34 11.08c-1.312-3.14-0.07-6.91 3.2-8.15 3.32-1.26 7.15.54 8.39 3.86 1.18 3.14-.07 6.9-3.2 8.15-.39.15-.79.23-1.19.23zm-.18-4.275a.692.692 0 0 0-.256-.04c-1.17 0-2.09-.88-2.3-2.03-.43-2.45 1.4-4.68 3.85-5.12.24-.04.48-.04.71-.04 1.03 0 1.83.7 2.12 1.7.53 1.77-1.11 3.5-2.88 3.5z"/></svg>;
const ApplePayIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto fill-current text-foreground"><title>Apple Pay</title><path d="M12.16 7.42c.023-.52.42-1.02 1.02-1.02.73 0 1.2.56 1.22 1.45l-.01.03c0 .88-.47 1.4-1.2 1.4-.64 0-1.03-.44-1.03-1.42v-.44zm-2.12.01c0 .9.53 1.47 1.27 1.47.79 0 1.23-.56 1.25-1.48l-.01-.03c-.02-.92-.5-1.42-1.24-1.42-.74 0-1.27.5-1.27 1.46z"/><path d="M20.895 8.136c-1.035-3.11-3.7-4.48-6.32-4.48-2.92 0-5.94 1.93-7.58 1.93-1.74 0-4.03-1.89-6.49-1.8-3.04.1-5.77 2.2-5.77 6.01 0 4.35 2.84 8.01 5.37 8.01 1.55 0 2.68-.97 4.2-2.03 1.54 1.05 2.82 2.03 4.54 2.03 2.54 0 5.25-3.66 5.25-7.97a7.07 7.07 0 0 0-.25-1.7z"/></svg>;
const GooglePayIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto fill-current text-foreground"><title>Google Pay</title><path d="M9.825 6.837c0-3.323 2.69-4.32 5.004-4.32 3.107 0 4.63 1.92 4.63 4.095 0 2.23-1.577 3.49-4.212 3.49-1.63 0-2.48-.59-3.23-1.21l-2.02 1.93c1.23 1.14 2.94 1.96 5.25 1.96 4.96 0 8.08-3.22 8.08-7.25C23.325 2.22 20.085 0 14.829 0 9.42 0 6.27 3.32 6.27 6.837v.03h3.555zm-6.27 6.96h19.89V24H3.555zm0-2.01h19.89v-2.01H3.555z"/></svg>;
