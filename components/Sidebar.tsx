'use client'

import { usePathname } from "next/navigation"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
  } from "@/components/ui/sidebar"
import { BellIcon, CalendarIcon, ChevronRightIcon, FolderIcon, HelpCircleIcon, HomeIcon, ScanLineIcon, SettingsIcon } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { Avatar } from "@radix-ui/react-avatar"
import { AvatarFallback, AvatarImage } from "./ui/avatar"
  
  const MenuItems = [
    {
        label: "Dashboard",
        icon: <HomeIcon />,
        href: "/dashboard",
    },
    {
        label: "Projects",
        icon: <FolderIcon />,
        href: "/projects",
    },
    {
        label: "Scans",
        icon: <ScanLineIcon />,
        href: "/scans",
    },
    {
        label: "Schedule",
        icon: <CalendarIcon />,
        href: "/schedule",
    }
    
  ]


  const MenuItems2 = [
    {
        label: "Notifications",
        icon: <BellIcon />,
        href: "/notifications",
    },

    {
        label: "Settings",
        icon: <SettingsIcon />,
        href: "/settings",
    },
    {
        label: "Support",
        icon: <HelpCircleIcon />,
        href: "/support",
    }
  ]
  export function AppSidebar() {
    const pathname = usePathname()
    return (
      <Sidebar className="bg-background border-none">
 <div className="flex items-center gap-2 p-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-white"></div>
              </div>
              <span className="text-2xl font-bold text-primary">aps</span>
            </div>
        <SidebarContent className="bg-background p-0">
            <SidebarGroup className="p-6 border-b">
                <SidebarMenu className="gap-0">
                    {MenuItems.map((item) => (
                            <Link className=" " href={item.href} >
                        <SidebarMenuItem className={cn("p-4 font-medium flex items-center text-gray-600 hover:text-primary rounded-full ", item.href === pathname ? "bg-primary/20 text-primary" : "")} key={item.href}>
                                {item.icon}
                                <span className="ml-4 ">

                                {item.label}
                                </span>
                        </SidebarMenuItem>
                            </Link>
                    ))}
                </SidebarMenu>

            </SidebarGroup>
            <SidebarGroup className="p-6 ">
                <SidebarMenu className="gap-0">
                    {MenuItems2.map((item) => (
                            <Link className=" " href={item.href} >
                        <SidebarMenuItem className={cn("p-4 font-medium flex items-center text-gray-600 hover:text-primary rounded-full ", item.href === pathname ? "bg-primary/20 text-primary" : "")} key={item.href}>
                                {item.icon}
                                <span className="ml-4 ">

                                {item.label}
                                </span>
                        </SidebarMenuItem>
                            </Link>
                    ))}
                </SidebarMenu>

            </SidebarGroup>
        
        </SidebarContent>
        <SidebarFooter className="p-6">
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Avatar className="w-10 h-10 rounded-full" >
                        <AvatarImage className="rounded-full" src="https://github.com/shadcn.png" />
                        <AvatarFallback>
                            AP
                        </AvatarFallback>
                    </Avatar>

                    <div>
                        <p className="text-xs text-gray-500">
                        admin@edu.com
                        </p>
                        <p className="text-sm font-medium">
                        Security Lead                        </p>
                    </div>
                </div>
                <ChevronRightIcon className="w-4 h-4 " />
            </div>
        </SidebarFooter>
      </Sidebar>
    )
  }