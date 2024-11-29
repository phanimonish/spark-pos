import InvoiceList from "../../../components/apps/invoice/Invoice-list";
import CardBox from "../../../components/shared/CardBox";
import { InvoiceProvider } from "../../../context/InvoiceContext";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Invoice List',
  },
];

const InvoiceListing = () => {
  return (
    <InvoiceProvider>
    <BreadcrumbComp title="Invoice List" items={BCrumb} />
    <CardBox>
        <InvoiceList />
    </CardBox>
</InvoiceProvider>
  );
};
export default InvoiceListing;
