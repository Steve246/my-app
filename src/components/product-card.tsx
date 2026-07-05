
interface ProductCardProps {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
}

export function ProductCard(props: ProductCardProps) {
    return (
        <div className="border p-4 rounded-md">
            <div className="w-full h-48 bg-gray-200 rounded-md"> {props.title}</div>
            <h3>{props.title}</h3>
            <img src={props.image} />
            <p>{props.description}</p>
            <p>{props.price}</p>
        </div>
    )
}