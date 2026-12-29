import { CircleUserRound, Menu, ShoppingCart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/queries";
import { countItems } from "@/features/cart/totals";
import { useMe } from "@/features/users/queries";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
];
const ADMIN_LINKS = [
  { to: "/addproduct", label: "Add product" },
  { to: "/users", label: "Users" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn("block w-full rounded-lg px-3 py-2 font-medium hover:bg-muted", isActive && "bg-muted text-primary");

export const Navbar = () => {
  const { user, loading, logOut } = useAuth();
  const { data: me } = useMe();
  const { data: cart } = useCart();
  const items = countItems(cart);
  const links = me?.isAdmin ? [...LINKS, ...ADMIN_LINKS] : LINKS;

  return (
    <header className="sticky top-0 z-20 border-b bg-card">
      <nav aria-label="Main" className="mx-auto flex max-w-screen-xl items-center gap-2 px-4 py-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {links.map(({ to, label }) => (
              <DropdownMenuItem key={to} asChild className="p-0">
                <NavLink to={to} end={to === "/"} className={linkClass}>
                  {label}
                </NavLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Link to="/" className="shrink-0">
          <img className="h-12 w-auto" src="/images/Logo.png" alt="Gadget Galaxy home" />
        </Link>

        <ul className="ml-4 hidden gap-1 md:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link to="/mycart" aria-label={items ? `My cart, ${items} items` : "My cart"}>
              <ShoppingCart className="h-6 w-6" aria-hidden="true" />
              {items > 0 && (
                <span className="absolute -right-0.5 -top-0.5 min-w-5 rounded-full bg-primary px-1 text-center text-xs leading-5 text-primary-foreground">
                  {items}
                </span>
              )}
            </Link>
          </Button>
          {!user && !loading && (
            <>
              <Button asChild size="sm">
                <Link to="/signin">Sign in</Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
                <Link to="/signup">Sign up</Link>
              </Button>
            </>
          )}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu">
                  <CircleUserRound className="h-6 w-6" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-3 py-1">
                  <p className="truncate font-semibold">{user.displayName}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onSelect={() => logOut().catch(console.error)}>
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
    </header>
  );
};
