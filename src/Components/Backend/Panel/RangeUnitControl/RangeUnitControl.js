import { RangeControl } from "@wordpress/components";
import { Fragment, useEffect, useRef, useState } from "react";
const RangeUnitControl = ({ label, className, style, value = "0px", onChange = () => {}, ...props }) => {
  const unitRef = useRef();
  const [toggle, setToggle] = useState(false);
  const units = [
    { label: "px", value: "px" },
    { label: "%", value: "%" },
    { label: "em", value: "em" },
    { label: "rem", value: "rem" },
    { label: "vw", value: "vw" },
    { label: "vh", value: "vh" },
  ];
  const number = parseFloat(value) || 0;
  const unit = value.replace(/^[\d.]+/, "");

  useEffect(() => {
    const handle = (e) => {
      if (!unitRef?.current?.contains(e.target)) {
        setToggle(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => {
      document.removeEventListener("mousedown", handle);
    };
  });
  const id = Math.floor(Math.random() * 999999);
  return (
    <Fragment>
      <style>{`
        .tbcnb-unit-range .labelWrapper {
            display: flex;
            justify-content: space-between;
          }
          .tbcnb-unit-range .rangeControlWrapper {
            display: flex;
          }

          .tbcnb-unit-range .unitControlBtn {
            font-size: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            border: 1px solid rgb(168, 168, 168);
            border-left: none;
            cursor: pointer;
            font-weight: 600;
            background-color: #0000;
            height: 32px;
            width: 21px;
            border-radius: 0 2px 2px 0;
            text-transform: uppercase;
            margin-left: -1px;
          }

          .tbcnb-unit-range .unitControlBtn:focus {
            border-color: #3858e9;
            border-left: 1px solid #3858e9;
          }
          .tbcnb-unit-range .unitControlWrapper {
            position: relative;
          }
          .tbcnb-unit-range .unitListWrapper {
            position: absolute;
            right: 0px;
            z-index: 9999 !important;
            background: #fff;
            font-weight: 600;
            border: 1px solid rgb(168, 168, 168);
            width: 19px;
            text-align: center;
            border-radius: 0 0 2px 2px;
          }
          .tbcnb-unit-range .unitList {
            margin: 0;
            cursor: default;
            font-size: 10px;
          }
          .tbcnb-unit-range .unitList:hover {
            background-color: #3858e9;
            color: aliceblue;
          }
          .tbcnb-unit-range .hoverBgColor {
            background-color: #3858e9;
            color: aliceblue;
          }


      `}</style>
      <div id={`unitId-${id}`} className={`tbcnb-unit-range ${className}`} style={style}>
        <div className="labelWrapper">
          <label htmlFor="">{label}</label>
        </div>
        <div className="rangeControlWrapper">
          <div style={{ width: "100%" }}>
            <RangeControl value={number} onChange={(val) => onChange(`${val ?? 0}${unit}`)} {...props} />
          </div>
          <div ref={unitRef} className="unitControlWrapper">
            <button onClick={() => setToggle(!toggle)} className="unitControlBtn">
              {unit}
            </button>
            {toggle && (
              <div className="unitListWrapper">
                {units.map((val, i) => (
                  <p
                    key={i}
                    onClick={() => {
                      onChange(`${number}${val.value}`);
                      setToggle(false);
                    }}
                    className={`unitList ${val.value === unit ? "hoverBgColor" : ""} `}
                  >
                    {val.label}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default RangeUnitControl;
