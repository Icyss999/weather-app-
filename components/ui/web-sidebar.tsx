import React from "react";
import {SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, } from "@/components/ui/sidebar";
import {Home} from "lucide-react"


function WebSideBar(){
    const MenuItem = [
        {
            Name: "Home",
            Url: "/app",
            Icon: Home

        }

    ]
 

    return(
        <SidebarProvider className="w-[100px] mt-[100px] border-black border-1 rounded-[16px]" >
            <SidebarMenu>
                {MenuItem.map((project) => (
                    <SidebarMenuItem key={project.Name}>
                    <SidebarMenuButton asChild className="mt-[50px] ">
                        <a href={project.Url}>
                        <project.Icon />
                        <span>{project.Name}</span>
                        </a>
                    </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarProvider>
        
    )
}


export {WebSideBar}

