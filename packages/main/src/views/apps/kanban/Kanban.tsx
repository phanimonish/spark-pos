import TaskManager from "../../../components/apps/kanban/TaskManager";
import CardBox from "../../../components/shared/CardBox";
import { KanbanDataContextProvider } from "../../../context/kanbancontext";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
    {
        to: "/",
        title: "Home",
    },
    {
        title: "Kanban",
    },
];

function kanban() {
    return (
        <>
            <KanbanDataContextProvider>
                <BreadcrumbComp title="Kanban app" items={BCrumb} />
                <CardBox>
                    <TaskManager />
                </CardBox>
            </KanbanDataContextProvider>
        </>
    )
}
export default kanban
