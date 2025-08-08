"use client";

import {
  LayoutDashboard,
  ShoppingCart,
  Star,
  User,
  Package,
  Layers,
  Tags,
  FolderArchive,
  LogOut,
  ShieldUser
} from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation"

export default function Sidebar() {
  const navlinks = [
    {
      name: "Dashboard",
      link: "/admin",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      name: "Products",
      link: "/admin/products",
      icon: <Package className="w-5 h-5" />,
    },
    {
      name: "Categories",
      link: "/admin/categories",
      icon: <Layers className="w-5 h-5" />,
    },
    {
      name: "Brands",
      link: "/admin/brands",
      icon: <Tags className="w-5 h-5" />,
    },
    {
      name: "Orders",
      link: "/admin/orders",
      icon: <ShoppingCart className="w-5 h-5" />,
    },
    {
      name: "Customers",
      link: "/admin/customers",
      icon: <User className="w-5 h-5" />,
    },
    {
      name: "Reviews",
      link: "/admin/reviews",
      icon: <Star className="w-5 h-5" />,
    },
    {
      name: "Collections",
      link: "/admin/collections",
      icon: <FolderArchive className="w-5 h-5" />,
    },
    {
      name: "Admins",
      link: "/admin/admins",
      icon: <ShieldUser className="w-5 h-5" />,
    }
  ];

  return (
    <section className="sticky top-0 flex flex-col gap-9 bg-white border-r px-5 py-3 h-screen overflow-hidden w-[250px]">
      <div className="flex justify-center pt-4">
        <Link href={"/"}><img className="h-14" src="/logo.png" alt="logo" /></Link>
      </div>
      <ul className="flex-1 h-full overflow-y-auto flex flex-col gap-4">
        {
          navlinks.map((item, index) => {
            return (
              <Tab item={item} key={index} />
            )
          })
        }
      </ul>
      <div className="flex justify-center w-full">
        <button onClick={()=> signOut()} className="flex gap-2 flex-row  items-center px-3 py-2 hover:bg-indigo-100 rounded-xl w-full justify-center ease-soft-spring transition-all duration-400"> <LogOut className="w-5 h-5" />Logout</button>

        {/* <button 
                       
                        className='bg-black text-white border-2 border-white px-5 font-bold py-2 rounded-full
                        '>Logout</button> */}
      </div>
    </section>
  );
}

function Tab({ item }) {
  const pathname = usePathname();
  const isSelected = pathname === item?.link;

  return (
    <Link href={item.link}>
      <li className={`flex items-center gap-3 px-4 py-2  font-semibold rounded-xl ${isSelected ? " bg-linear-to-t from-sky-500 to-indigo-500  ease-soft-spring transition-all duration-300 text-white" : "bg-white text-black"}`}>
        {item.icon}
        {item.name}
      </li>
    </Link>
  )
}