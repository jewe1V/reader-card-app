import React from "react";
import { View } from "react-native";
import QRCode from "react-native-qrcode-svg";

interface Props {
  userId: string;
}

const UserQR: React.FC<Props> = ({ userId }) => {
  return (
    <View style={{ padding: 20 }}>
      <QRCode
        value={userId}
        size={220}
        backgroundColor="white"
        color="black"
      />
    </View>
  );
};

export default UserQR;
