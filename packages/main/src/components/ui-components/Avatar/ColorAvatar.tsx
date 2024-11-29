import { Avatar } from "flowbite-react";

import CardBox from "@src/components/shared/CardBox";

import ColorAvatarCode from "./Code/ColorAvatarCode";

const ColorAvatar = () => {
  return (
    <div>
      <CardBox>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-lg font-semibold">Colors</h4>
          <ColorAvatarCode />
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            <Avatar
              img="/src/assets/images/profile/user-5.jpg"
              rounded
              bordered
              color="gray"
            />
            <Avatar
              img="/src/assets/images/profile/user-5.jpg"
              rounded
              bordered
              color="light"
            />
            <Avatar
              img="/src/assets/images/profile/user-5.jpg"
              rounded
              bordered
              color="purple"
            />
            <Avatar
              img="/src/assets/images/profile/user-5.jpg"
              rounded
              bordered
              color="success"
            />
            <Avatar
              img="/src/assets/images/profile/user-5.jpg"
              rounded
              bordered
              color="pink"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Avatar img="/src/assets/images/profile/user-5.jpg" bordered color="gray" />
            <Avatar img="/src/assets/images/profile/user-5.jpg" bordered color="light" />
            <Avatar img="/src/assets/images/profile/user-5.jpg" bordered color="purple" />
            <Avatar img="/src/assets/images/profile/user-5.jpg" bordered color="success" />
            <Avatar img="/src/assets/images/profile/user-5.jpg" bordered color="pink" />
          </div>
        </div>
      </CardBox>
    </div>
  );
};

export default ColorAvatar;
