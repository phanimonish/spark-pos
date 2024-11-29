import EmaiilApp from "../../../components/apps/email";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Email",
  },
];
const Emaiil = () => {
  return (
    <>
      <BreadcrumbComp title="Email App" items={BCrumb} />
      <EmaiilApp />
    </>
  );
};
export default Emaiil;
