// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React from 'react';
import BreadcrumbComp from '../../../layouts/full/shared/breadcrumb/BreadcrumbComp';
import EcommerceShop from '../../../components/apps/ecommerce/productGrid';



const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Shop',
  },
];
const Ecommerce = () => {


  return (
    <>
        <BreadcrumbComp title="Shop App" items={BCrumb} />
        <EcommerceShop />
    </>

  );
};

export default Ecommerce;
