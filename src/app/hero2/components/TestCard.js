export function TestCard(props) {
    const { name } = props;
    const { level } = props;
    const { type } = props;
    const { image } = props
    return(
        <div className="border-4 border-black , w-96 , rounded-md ">
            <img className="mask-b-from-50% mask-radial-[50%_90%] mask-radial-from-80% bg-[url(/img/mountains.jpg)] , w-96 , h-200" src={image}/>
            <h1>Name:{name}</h1>
            <p>Level:{level}</p>
            <p>Type:{type}</p>
        </div>
    )
}