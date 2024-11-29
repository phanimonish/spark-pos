import ChatsApp from "../../../components/apps/chat";
import BreadcrumbComp from "../../../layouts/full/shared/breadcrumb/BreadcrumbComp";



const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Chat",
  },
];
const Chats = () => {
  return (
    <>
      <BreadcrumbComp title="Chat App" items={BCrumb} />
      <ChatsApp />
    </>
  );
};

export default Chats;
