import { Restaurant } from "@/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Dot } from "lucide-react";

type Props={
    restaurant:Restaurant;
}

const RestaurantInfo = ({restaurant}:Props) => {
  
    //updated for 4 cuisines per line
    const chunkArray = (array: string[], chunkSize: number) => {
        const chunks = [];
        for (let i = 0; i < array.length; i += chunkSize) {
            chunks.push(array.slice(i, i + chunkSize));
        }
        return chunks;
    }
    const cuisineChunks = chunkArray(restaurant.cuisines, 4);
  
    return (
    <Card className="border-sla" >
        <CardHeader>
            <CardTitle className="text-3xl font-bold tracking-tight">
                {restaurant.restaurantName}
            </CardTitle>
            <CardDescription>
                {restaurant.city},{restaurant.country}
            </CardDescription>
        </CardHeader>
        {/* <CardContent className="flex">
        {restaurant.cuisines.map((item,index)=>(
            <span className="flex">
                <span>{item}</span>
                {index<restaurant.cuisines.length-1 && <Dot/>}
            </span>
        ))}
        </CardContent> */}
        <CardContent className="flex">
                {cuisineChunks.map((chunk, chunkIndex) => (
                    <span key={chunkIndex} className="flex flex-row flex-wrap">
                        {chunk.map((cuisine, index) => (
                            <span key={index} className="flex">
                                <span>{cuisine}</span>
                                {index < chunk.length - 1 && <Dot />}
                            </span>
                            
                        ))}
                    </span>
                ))}
            </CardContent>

    </Card>
    
  )
}

export default RestaurantInfo
