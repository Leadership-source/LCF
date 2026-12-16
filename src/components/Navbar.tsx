import { useEffect, useId, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { ROUTES } from "../constants/routes";
import { Logo } from "./Logo";

const leadershipVoicesPath = `${ROUTES.GETINVOLVE}#leadership-voices`;

function GetInvolvedMenu({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const control = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const { pathname } = useLocation();
  const active = pathname === ROUTES.GETINVOLVE;
  const close = () => { setOpen(false); onNavigate?.(); };

  return (
    <li
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) { setOpen(false); control.current?.focus(); }
      }}
    >
      <button
        type="button"
        ref={control}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 ${mobile ? "w-full" : `border-b-2 ${active ? "border-orange-500" : "border-transparent"}`}`}
      >
        Get Involved
        <ChevronDown size={18} aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className={mobile ? "ml-1 space-y-1 border-l border-orange-200 pl-3" : "absolute left-0 top-full z-50 mt-2 min-w-56 rounded-xl border border-orange-100 bg-white p-2 text-base text-orange-900 shadow-lg"}
      >
        <li><NavLink to={ROUTES.GETINVOLVE} onClick={close} className="block rounded-lg px-3 py-2.5 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-700">Get Involved overview</NavLink></li>
        <li><a href={leadershipVoicesPath} onClick={close} className="block rounded-lg px-3 py-2.5 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-700">Leadership Voices</a></li>
      </ul>
    </li>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== ROUTES.GETINVOLVE || hash !== "#leadership-voices") return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("leadership-voices")?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white shadow-md lg:rounded-none rounded-lg rounded-t-none  ">
      <div className="px-6 py-3  lg:rounded-none lg:px-10 lg:py-3 flex justify-between items-center  border-b lg:border-b-0 border-orange-900/80">
        <Logo />

        {/* Desktop Menu */}
        <ul className="hidden lg:flex text-orange-500 font-semibold text-xl  items-center gap-10">
          <li>
            <NavLink
              to={ROUTES.HOME}
              className={({ isActive }) =>
                `  transition ${
                  isActive
                    ? "border-b-2 border-orange-500"
                    : "border-b-2 border-transparent"
                }`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to={ROUTES.ABOUT}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-500 pb-1"
                  : "border-b-2 border-transparent pb-1"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to={ROUTES.TEAMS}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-500 pb-1"
                  : "border-b-2 border-transparent pb-1"
              }
            >
              Our People
            </NavLink>
          </li>

          <li>
            <NavLink
              to={ROUTES.EVENTS}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-500 pb-1"
                  : "border-b-2 border-transparent pb-1"
              }
            >
              Events
            </NavLink>
          </li>

          <GetInvolvedMenu />
          <li>
            <NavLink
              to={ROUTES.NEWS}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-500 pb-1"
                  : "border-b-2 border-transparent pb-1"
              }
            >
              News
            </NavLink>
          </li>
        </ul>

        <button className="hidden lg:block rounded-md bg-orange-500 px-6 py-3 text-xl font-semibold text-white ">
          <NavLink
            to={ROUTES.CONTACT}
            className={({ isActive }) =>
              isActive ? " " : "border-b-2 border-transparent pb-1"
            }
          >
            Contact
          </NavLink>
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="lcf-mobile-navigation"
        >
          {isOpen ? (
            <X size={28} className="text-orange-500" />
          ) : (
            <Menu size={28} className="text-orange-500" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="lcf-mobile-navigation"
        inert={!isOpen}
        className={`transition-all  rounded-b-4xl rounded-t-none rounded-l-none rounded-r-none bg-white duration-300 ease-in-out lg:hidden ${
          isOpen ? "max-h-[75vh] overflow-y-auto" : "max-h-0 overflow-hidden"
        }`}
      >
        <div className="py-10 px-6  flex flex-col gap-4">
          <ul className="flex text-orange-500 text-md flex-col gap-4 ">
            <li>
              <NavLink
                to={ROUTES.HOME}
                className=""
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.ABOUT} onClick={() => setIsOpen(false)}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.TEAMS} onClick={() => setIsOpen(false)}>
                Our People
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.EVENTS} onClick={() => setIsOpen(false)}>
                Events
              </NavLink>
            </li>

            <GetInvolvedMenu mobile onNavigate={() => setIsOpen(false)} />
            <li>
              <NavLink to={ROUTES.NEWS} onClick={() => setIsOpen(false)}>
                News
              </NavLink>
            </li>
          </ul>
          <button className="block lg:hidden rounded-md bg-orange-500 px-6 py-3 text-md font-semibold text-white ">
            <NavLink
              to={ROUTES.CONTACT}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-white pb-1"
                  : "border-b-2 border-transparent pb-1"
              }
            >
              Contact
            </NavLink>
          </button>
        </div>
      </div>
    </nav>
  );
}
