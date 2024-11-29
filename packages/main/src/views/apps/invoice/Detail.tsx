import InvoiceDetail from "../../../components/apps/invoice/Invoice-detail";
import CardBox from "../../../components/shared/CardBox";
import { InvoiceProvider } from "../../../context/InvoiceContext";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Invoice Details',
  },
];

const InvoiceDetailPage = () => {
  return (
    <InvoiceProvider>
    <BreadcrumbComp title="Invoice Details" items={BCrumb} />
    <CardBox>
        <InvoiceDetail />
    </CardBox>
</InvoiceProvider>
  );
};
export default InvoiceDetailPage;
