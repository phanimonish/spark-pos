import CreateTicketForm from "../../../components/apps/tickets/CreateTicketForm";
import { TicketProvider } from "../../../context/TicketContext";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
    {
        to: "/",
        title: "Home",
    },
    {
        title: "Tickets",
    },
];
const CreateTickets = () => {
    return (
        <>

            <BreadcrumbComp title="Tickets App" items={BCrumb} />
            <TicketProvider>
                <CreateTicketForm />
            </TicketProvider>


        </>
    );
};

export default CreateTickets;