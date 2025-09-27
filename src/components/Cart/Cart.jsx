import style from './Cart.module.css'

const Cart = ({ title, description }) => {
    return (
        <section className={style.cart}>
            <h1>{title}</h1>
            <p>{description}</p>
            <p>NO NECESITA PARAMETROS</p>
        </section>
    )
}

export default Cart;