import { Menu, Transition } from "@headlessui/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useRouter } from "next/router";
import { Fragment, useEffect, useState } from "react";

const MobileNavbar = ({ open, setOpen, NavItems }) => {
  const router = useRouter();
  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`${
          open ? "" : "hidden"
        } overflow-none fixed top-0 z-50 h-full w-full backdrop-blur-sm lg:hidden`}
      />
      <div
        className={`transform ${
          open ? "" : "translate-x-full"
        } z-60 fixed right-0 top-0 h-full w-80 rounded-l-xl bg-black bg-opacity-90 text-white transition-all duration-300 lg:translate-x-full`}
      >
        <div className="relative h-full w-full">
          <div className="justify-content-center flex items-center justify-between border-b-4 border-white/20 px-5 py-4">
            <div className="flex items-center">
              <img
                href="/"
                width="33"
                className="icon-glow mr-2 rounded-full"
                src="/img/crafty.png"
              />
              <p className="ml-1 text-2xl font-extrabold">
                Premier{" "}
                <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                  Crafty
                </span>
              </p>
            </div>
            <button onClick={() => setOpen(!open)}>
              <i className="fa fa-times mr-2 cursor-pointer text-xl text-red-500" />
            </button>
          </div>
          {NavItems.filter((a) => a.link).map((item, itemIndex) => (
            <Link href={item.href} key={itemIndex}>
              <div
                key={itemIndex}
                className={`${
                  router.asPath === item.href ? "bg-teal-400 bg-opacity-5" : ""
                } z-50 my-2 block cursor-pointer p-4 font-semibold opacity-75 transition-all duration-150 hover:opacity-100`}
              >
                <i
                  className={`${
                    router.asPath === item.href ? item.activeIcon : item.icon
                  } mr-2`}
                />
                {item.name}
              </div>
            </Link>
          ))}
          {NavItems.filter((a) => !a.link).map((item, itemIndex) => (
            <a href={item.href} key={itemIndex}>
              <div
                key={itemIndex}
                className={`text-semibold my-2 block cursor-pointer p-4 opacity-75 transition-all duration-150 hover:opacity-100`}
              >
                <i
                  className={`${
                    router.asPath === item.href ? item.activeIcon : item.icon
                  } mr-2`}
                />
                {item.name}
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

const Header = ({ $, NavItems }) => {
  const [open, setOpen] = useState(false);
  const [colors, setColors] = useState(false);
  const [isDiscovered, setIsDiscovered] = useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const colorsThemes = [
    { id: "violet", color: "violet", label: "Violet" },
    { id: "blue", color: "blue", label: "Sky" },
    { id: "emerald", color: "emerald", label: "Emerald" },
    { id: "rose", color: "rose", label: "Rose" },
    { id: "amber", color: "amber", label: "Amber" },
  ];

  const ChangeColor = (id) => {
    setTheme(id);
    setIsDiscovered(true);
  };

  const [hue, setHue] = useState("");
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    if (typeof localStorage == "undefined") return;
    const banner = localStorage.getItem("$Award_close_banner");
    if (!banner) setBanner(true);
    const theme = localStorage.getItem("theme");
    if (theme === "violet") setHue("hue-rotate-[230deg]");
    if (theme === "blue") setHue("hue-rotate-[180deg]");
    if (theme === "emerald") setHue("hue-rotate-[70deg]");
    if (theme === "rose") setHue("hue-rotate-[330deg]");
    if (theme === "amber") setHue("");
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-black/10 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <a href="/">
                <img
                  src="/img/crafty.png"
                  className={`
                rounded-full 
                `}
                  width="50"
                  height="50"
                  href="/"
                />
              </a>
            </div>
            <ul className="text-semibold hidden items-center space-x-4 lg:flex">
              {NavItems.filter((a) => a.link).map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Link href={item.href}>
                    <a
                      className={`${
                        router.asPath === item.href
                          ? "text-white/75 hover:text-amber-500"
                          : "border-black/0 text-white/75 hover:text-amber-500"
                      } link-underline link-underline-black link pb-3 font-medium no-underline outline-none transition-all duration-200`}
                    >
                      <i
                        className={`${
                          router.asPath === item.href
                            ? item.activeIcon
                            : item.icon
                        } mr-2`}
                      />{" "}
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
              {NavItems.filter((a) => !a.link).map((item, itemIndex) => (
                <li key={itemIndex}>
                  <a target="_blank" href={item.href}>
                    <div
                      className={`${
                        router.asPath === item.href
                          ? "text-white/75 hover:text-amber-500"
                          : "border-black/0 text-white/75 hover:text-amber-500"
                      } link-underline link-underline-black link font-medium no-underline outline-none transition-all duration-200`}
                    >
                      <i
                        className={`${
                          router.asPath === item.href
                            ? item.activeIcon
                            : item.icon
                        } mr-2`}
                      />{" "}
                      {item.name}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex items-center space-x-1">
            <button
              onClick={() => setOpen(!open)}
              className=" rounded-md bg-transparent  px-2 py-2 text-center text-white  hover:bg-amber-400 hover:bg-opacity-20 lg:hidden"
            >
              <i className={`fa ${open ? "fa-times" : "fa-bars"} text-lg`} />
            </button>

            <ul className="relative flex flex-row items-center gap-1 space-x-3 pr-3">
              <div className="relative flex h-7 w-7 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-amber-500 to-amber-700 py-2.5 font-medium text-white shadow-lg shadow-amber-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 md:h-11 md:w-11">
                <Link href="https://discord.gg/jTCTEWncAD">
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 cursor-pointer `}
                  />
                </Link>
              </div>

              <div className="relative flex h-7 w-7 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-amber-500 to-amber-700 py-2.5 font-medium text-white shadow-lg shadow-amber-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 md:h-11 md:w-11">
                <Link href="https://www.paypal.com/paypalme/andrih1997">
                  <img
                    src="/img/paypalnew.png"
                    className={`h-6 w-6 cursor-pointer `}
                  />
                </Link>
              </div>

              <div className="relative flex h-7 w-7 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-amber-500 to-amber-700 py-2.5 font-medium text-white shadow-lg shadow-amber-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 md:h-11 md:w-11">
                <Link href="/FAQs">
                  <img
                    src="/img/question.png"
                    className={`h-6 w-6 cursor-pointer `}
                  />
                </Link>
              </div>
            </ul>

            <Menu as="div" className="relative text-left">
              <Menu.Button>
                <div
                  onClick={() => setColors(!colors)}
                  className="relative h-8 w-8 flex-none rounded-xl bg-gradient-to-tl from-amber-500 to-amber-700 text-white transition-all duration-200 hover:opacity-80 md:h-11 md:w-11"
                >
                  <div className="flex h-full w-full items-center justify-center">
                    {/* <i className="far fa-swatchbook text-zin-900" /> */}
                    <img
                      src="/img/swatchbook.png"
                      className={`h-6 w-6 cursor-pointer`}
                    />
                    {!isDiscovered && (
                      <>
                        <div className="absolute -right-0.5 -top-0.5 h-3 w-3 animate-ping rounded-full bg-gradient-to-br from-red-600 to-red-700" />
                        <div className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-gradient-to-br from-red-600 to-red-700" />
                      </>
                    )}
                  </div>
                </div>
              </Menu.Button>
              <Transition
                show={colors}
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items
                  className="absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-md border border-black/10 bg-white p-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-white/10 dark:bg-black"
                  static
                >
                  <div className="space-y-1 px-1 py-2">
                    {colorsThemes.map((th, thIdx) => (
                      <Menu.Item key={thIdx}>
                        <button
                          onClick={() => ChangeColor(th.id)}
                          className={`group flex w-full items-center rounded-md px-3 py-2 transition-all duration-150 ${
                            theme === th.id
                              ? `bg-500 text-white shadow-md shadow-violet-500/10`
                              : "text-black/75 hover:bg-gray-100/50 hover:text-black/100 dark:text-white/75 dark:hover:bg-gray-800/20 dark:hover:text-white/100"
                          } `}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span>{th.label} </span>
                            <i
                              className={`${
                                theme === th.id
                                  ? "border-white dark:border-black"
                                  : "border-black/0"
                              } fad fa-circle rounded-full text-500-${String(
                                th.color,
                              )} mr-1`}
                            />
                          </div>
                        </button>
                      </Menu.Item>
                    ))}
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
        </div>
      </header>
      <MobileNavbar
        open={open}
        setOpen={setOpen}
        NavItems={NavItems}
        Menu={() => setOpen(!open)}
      />
    </>
  );
};

export default Header;
