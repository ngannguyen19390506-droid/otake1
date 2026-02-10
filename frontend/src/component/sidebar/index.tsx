import { Text } from "@chakra-ui/layout";
import LogoFile from "assets/blank-page.png";
import { CardGray } from "component/StyledComponent";
import LogoWithoutText from "assets/logo_without_text.png";

const Sidebar = ({ width = "269px" }) => {
  return (
    <div style={{ width: width, height: "100vh" }}>
      <CardGray style={{ alignItems: "center", background: "#fff" }}>
        <img src={LogoWithoutText} alt="" />
      </CardGray>
      {/* <img src={LogoWithoutText} alt="" /> */}
      <Text
        color="var(--header-color)"
        bg="#fde7c3"
        padding="7px 15px"
        fontSize="14px"
        fontWeight="bold"
        display="flex"
        flexDirection="row"
      >
        <img
          src={LogoFile}
          alt=""
          style={{ height: "16px", width: "12px", marginTop: "2px" }}
          className="mr-3"
        />
        介護記録・履歴
      </Text>
    </div>
  );
};

export default Sidebar;
