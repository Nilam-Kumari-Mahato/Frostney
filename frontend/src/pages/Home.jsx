import home from '../assets/home.png'

export default function Home() {
    return (
        <section
            style={{
                backgroundImage: `url(${home})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
                backgroundPosition: 'center 100%',
                height: '100vh',
                width: '100%'
            }}
        >
        </section>
    )
}