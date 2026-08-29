/** Commands the shopper can perform. */
export type Shop = {
  login(username?: string, password?: string): Promise<void>;
  addToCart(productId: string): Promise<void>;
  goToCart(): Promise<void>;
  startCheckout(): Promise<void>;
  fillCheckoutForm(firstName: string, lastName: string, zip: string): Promise<void>;
  placeOrder(): Promise<void>;
};

/** Questions a spec can ask about app state. */
export type Verify = {
  orderComplete(): Promise<void>;
  stillOnCheckout(): Promise<void>;
  fieldError(field: string, message: string): Promise<void>;
};
