import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";
import ContactApp from "../../../components/apps/contacts";

export const Contact = () => {
    const BCrumb = [
        {
          to: "/",
          title: "Home",
        },
        {
          title: "Contact",
        },
      ];
    return (
        <>
              <BreadcrumbComp title="Contact App" items={BCrumb} />
              <ContactApp />
        </>
    )
}

export default Contact