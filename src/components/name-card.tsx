interface NameCardProps {
    name: string
    age: number
    gender: string
}

export function NameCard(NameCardProps: NameCardProps) {
    const { name, age, gender } = NameCardProps
    return (
        <div className="bg-blue-100" p-2>
            <h1> Name card </h1>
            <div>Name: {name}</div>
            <div> Age: {age}</div>
            <div> Gender: {gender}</div>
        </div>
    )
}