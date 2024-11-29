import EditInvoicePage from "../../../components/apps/invoice/Edit-invoice";
import CardBox from "../../../components/shared/CardBox";
import { InvoiceProvider } from "../../../context/InvoiceContext";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Invoice Edit',
  },
];

const InvoiceEdit = () => {
  return (
    <InvoiceProvider>
    <BreadcrumbComp title="Invoice Edit" items={BCrumb} />
    <CardBox>
        <EditInvoicePage />
    </CardBox>
</InvoiceProvider>
  );
};

export default InvoiceEdit;
