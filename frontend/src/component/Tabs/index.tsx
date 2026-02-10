import { TabsProps } from "antd";
import StyledTabs from "./styled";
import { cn } from "utils/classnames";

interface PropsType extends TabsProps {
  tabsType?: "button-rounded";
}

const Tabs = ({ tabsType, className, ...props }: PropsType) => {
  return (
    <StyledTabs className={cn(tabsType || "default", className)} {...props} />
  );
};

export default Tabs;
