"use client";

import logo from "@/../public/assests/logo.svg";
import { site } from "@/app/config/site";
import { DownOutlined } from "@ant-design/icons";
import {
  Badge,
  Button,
  Dropdown,
  Layout,
  message,
  Space,
  Typography,
} from "antd";
import { Notification as NotificationIcon } from "iconsax-react";
import Cookies from "js-cookie";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AnnouncementNotifications from "./Annoucements";
import UserMenuPanel from "./UserMainDropdown";

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    setSelected(pathname.split("/")[2]);
  }, [pathname]);

  const links = site?.navBar?.links || [];

  const handleMenuClick = ({ key }) => {
    if (key === "logout") {
      // Remove token and userid cookies
      Cookies.remove("token");
      Cookies.remove("userid");
      message.success("Logout successful");

      // Redirect to login page
      router.push("/login");
    }

    if (key === "profile") {
      router.push("/profile");
    }
  };

  const userMenu = {
    items: [
      { key: "profile", label: "Profile" },
      { key: "logout", label: "Logout" },
    ],
    onClick: handleMenuClick,
  };

  return (
    <>
      <AntHeader className=" px-[5rem] sticky top-0 z-10 bg-black p- flex items-center justify-between">
        {/* Logo + Links */}

        <div className=" flex items-center gap-10">
          <div className=" flex items-center gap-2">
            <Image src={logo} alt="Vitepe" className="h-8 w-auto" />
            <span className="text-white text-lg font-semibold">Vitepe</span>
          </div>
          <nav className="flex gap-6 text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`transition-all ease-in-out px-3 py-1 rounded-lg ${
                  selected === link.value
                    ? "text-[#151515] bg-white"
                    : "text-white hover:text-white/80"
                }`}
                onClick={() => setSelected(link.value)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right-side controls */}
        <div className="flex items-center gap-4">
          <Badge count={0} size="small">
            <Button
              type="text"
              icon={<NotificationIcon variant="Bold" color="#fff" />}
              onClick={() => setVisible(true)}
            />
            <AnnouncementNotifications
              visible={visible}
              setVisible={setVisible}
            />
          </Badge>
          {pathname === "/dashboard/home" ? (
            <Dropdown
              dropdownRender={() => <UserMenuPanel />}
              trigger={["click"]}
              placement="bottomRight"
            >
              <Button
                type="text"
                className="text-black bg-white hover:!bg-white"
              >
                <Space>
                  Main
                  <DownOutlined />
                </Space>
              </Button>
            </Dropdown>
          ) : (
            <Dropdown menu={userMenu} trigger={["click"]}>
              <Button
                type="text"
                className="text-black bg-white hover:!bg-white"
              >
                <Space>
                  Main
                  <DownOutlined />
                </Space>
              </Button>
            </Dropdown>
          )}
        </div>
      </AntHeader>
    </>
  );
};

export default Header;
