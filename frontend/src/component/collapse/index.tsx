import { ReactNode, useMemo, useState } from "react";

export interface CollapseItem {
  children: ReactNode;
}

interface HeaderInternalState {
  open: boolean;
}

interface Props {
  items: CollapseItem[];
  header: ((state: HeaderInternalState) => ReactNode) | string;
  headerClassName?: string;
  containerClassName?: string;
  expandedSource?: string;
}

function Collapse(props: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const prepareForHeader = useMemo(() => {
    return {
      open: isOpen,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <div className={`flex flex-col ${props.containerClassName}`}>
      {/* HEADER */}
      <div
        className="py-[18px] px-4 cursor-pointer"
        onClick={() => setIsOpen((x) => !x)}
      >
        {typeof props.header === "string" ? (
          <div className={`flex items-center gap-x-4 ${props.headerClassName}`}>
            <span>{props.header}</span>
            <img
              src={props.expandedSource || "/images/icon-caret-black.svg"}
              alt="icon-down"
              style={{
                transition: "transform ease 0.2s",
                transform: isOpen ? "" : "rotate(180deg)",
              }}
            />
          </div>
        ) : (
          props.header(prepareForHeader)
        )}
      </div>

      {/* BODY */}
      {isOpen && (
        <div className="flex flex-col transition-all duration-300">
          {props.items.map((item, index) => (
            <div key={"collapse_" + index}>{item.children}</div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Collapse;
