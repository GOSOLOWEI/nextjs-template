import {
  Banknote,
  Calendar,
  ChartBar,
  CheckSquare,
  Fingerprint,
  Forklift,
  Gauge,
  GraduationCap,
  Kanban,
  LayoutDashboard,
  ListTodo,
  Lock,
  type LucideIcon,
  Mail,
  MessageSquare,
  ReceiptText,
  Server,
  ShoppingBag,
  SquareArrowUpRight,
  Users,
} from "lucide-react";

export type NavBadge = "新" | "待定";

export interface NavSubItem {
  id: string;
  title: string;
  url: string;
  icon?: LucideIcon;
  badge?: NavBadge;
  disabled?: boolean;
  newTab?: boolean;
}

interface NavItemBase {
  id: string;
  title: string;
  icon?: LucideIcon;
  badge?: NavBadge;
  disabled?: boolean;
  newTab?: boolean;
}

export interface NavMainLinkItem extends NavItemBase {
  url: string;
  subItems?: never;
}

export interface NavMainParentItem extends NavItemBase {
  subItems: NavSubItem[];
}

export type NavMainItem = NavMainLinkItem | NavMainParentItem;

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "仪表板",
    items: [
      {
        id: "default",
        title: "默认",
        url: "/dashboard/default",
        icon: LayoutDashboard,
      },
      {
        id: "crm",
        title: "CRM",
        url: "/dashboard/crm",
        icon: ChartBar,
      },
      {
        id: "finance",
        title: "财务",
        url: "/dashboard/finance",
        icon: Banknote,
      },
      {
        id: "analytics",
        title: "分析",
        url: "/dashboard/analytics",
        icon: Gauge,
      },
      {
        id: "productivity",
        title: "生产力",
        url: "/dashboard/productivity",
        icon: ListTodo,
      },
      {
        id: "ecommerce",
        title: "电商",
        url: "/dashboard/ecommerce",
        icon: ShoppingBag,
      },
      {
        id: "academy",
        title: "学院",
        url: "/dashboard/academy",
        icon: GraduationCap,
      },
      {
        id: "logistics",
        title: "物流",
        url: "/dashboard/logistics",
        icon: Forklift,
      },
      {
        id: "infrastructure",
        title: "基础设施",
        url: "/dashboard/infrastructure",
        icon: Server,
        badge: "新",
      },
    ],
  },
  {
    id: 2,
    label: "页面",
    items: [
      {
        id: "email",
        title: "邮件",
        url: "/dashboard/mail",
        icon: Mail,
      },
      {
        id: "chat",
        title: "聊天",
        url: "/dashboard/chat",
        icon: MessageSquare,
      },
      {
        id: "calendar",
        title: "日历",
        url: "/dashboard/calendar",
        icon: Calendar,
      },
      {
        id: "kanban",
        title: "看板",
        url: "/dashboard/kanban",
        icon: Kanban,
      },
      {
        id: "tasks",
        title: "任务",
        url: "/dashboard/tasks",
        icon: CheckSquare,
        badge: "新",
      },
      {
        id: "invoice",
        title: "发票",
        url: "/dashboard/invoice",
        icon: ReceiptText,
      },
      {
        id: "users",
        title: "用户",
        url: "/dashboard/users",
        icon: Users,
      },
      {
        id: "roles",
        title: "角色",
        url: "/dashboard/roles",
        icon: Lock,
      },
      {
        id: "authentication",
        title: "认证",
        icon: Fingerprint,
        subItems: [
          { id: "auth-login-v1", title: "登录 v1", url: "/auth/v1/login", newTab: true },
          { id: "auth-login-v2", title: "登录 v2", url: "/auth/v2/login", newTab: true },
          { id: "auth-register-v1", title: "注册 v1", url: "/auth/v1/register", newTab: true },
          { id: "auth-register-v2", title: "注册 v2", url: "/auth/v2/register", newTab: true },
        ],
      },
    ],
  },
  {
    id: 3,
    label: "旧版",
    items: [
      {
        id: "legacy-dashboards",
        title: "仪表板",
        subItems: [
          { id: "legacy-default", title: "默认 V1", url: "/dashboard/default-v1" },
          { id: "legacy-crm", title: "CRM V1", url: "/dashboard/crm-v1" },
          { id: "legacy-finance", title: "财务 V1", url: "/dashboard/finance-v1" },
          { id: "legacy-analytics", title: "分析 V1", url: "/dashboard/analytics-v1" },
        ],
      },
    ],
  },
  {
    id: 4,
    label: "其他",
    items: [
      {
        id: "others",
        title: "其他",
        url: "/dashboard/coming-soon",
        icon: SquareArrowUpRight,
        badge: "待定",
        disabled: true,
      },
    ],
  },
];
