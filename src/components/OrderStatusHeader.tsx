import { Order } from "@/types";
import { Progress } from "./ui/progress";
import { ORDER_STATUS } from "@/config/order-status-config";

type Props = {
  order: Order;
};

const OrderStatusHeader = ({ order }: Props) => {
  const getExpectedDelivery = () => {
    

    const created = new Date(order?.createdAt);
    const estimatedDeliveryTime=order?.restaurant?.estimatedDeliveryTime;

    const hoursToAdd=Math.floor(estimatedDeliveryTime/60);
    const minutesToAdd=estimatedDeliveryTime%60;

    created.setHours(created.getHours() +hoursToAdd);

    created.setMinutes(created.getMinutes() + minutesToAdd);

    // const hours=created.getHours();
    // const minutes=created.getMinutes();

    let hours = created.getHours();
    const minutes = created.getMinutes();
    let amOrPm = 'AM';

    if (hours >= 12) {
        amOrPm = 'PM';
        hours -= 12;
    }

    if (hours === 0) {
        hours = 12; // 12:xx AM/PM is 12:xx
    }


    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const paddedHours=hours<10?`0${hours}`:hours;
    return `${paddedHours}:${paddedMinutes} ${amOrPm}`;
  };

  const getOrderStatusInfo=()=>{
    return ORDER_STATUS.find((status)=>status.value===order?.status) || ORDER_STATUS[0];
  }

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tighter flex flex-col gap-5 md:flex-row md:justify-between">
        <span>Order Status:{getOrderStatusInfo().label}</span>
        <span>Expected by: {getExpectedDelivery()}</span>
      </h1>
      <Progress className=" animate-pulse" value={getOrderStatusInfo().progressValue} />
    </>
  );
};

export default OrderStatusHeader;
