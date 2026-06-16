// // RenderContent.jsx

// import React from "react";
// import Header from "../common/Header";
// import "../../styles/header.css";

// const RenderContent = ({ product }) => {
//     if (!product) {
//         return (
//             <>
//                 <Content />
//                 <Space width="10px" />

//                 <Content />
//                 <Space width="10px" />

//                 <Content />
//             </>
//         );
//     }

//     const rows = [];

//     for (let i = 0; i < product.length; i += 5) {
//         rows.push(
//             <div className="row" key={i}>
//                 {product.slice(i, i + 5).map((item, index) => (
//                     <React.Fragment key={index}>
//                         <Content product={item} />
//                         <Space width="10px" />
//                     </React.Fragment>
//                 ))}
//             </div>
//         );
//     }

//     return rows;
// };

// export default RenderContent;

