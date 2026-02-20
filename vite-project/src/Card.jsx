export default function Card({image, title, price}) {
    return (
      <div className="divBlusa">
        <img
          src={image}
          alt="blusa"
        />
        <h1>{title}</h1>
        <p>{price}</p>
      </div>
    );
}