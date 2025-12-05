import React from 'react';

const FoodCard = ({ food, onAdd }) => {
    return (
        <div style={styles.card}>
            <div style={styles.imageContainer}>
                <img src={food.imageUrl} alt={food.name} style={styles.image} />
                <div style={styles.category}>{food.category}</div>
            </div>
            <div style={styles.content}>
                <div style={styles.header}>
                    <h3 style={styles.title}>{food.name}</h3>
                    <span style={styles.price}>${food.price.toFixed(2)}</span>
                </div>
                <p style={styles.desc}>{food.description}</p>
                <button className="btn-primary" style={styles.btn} onClick={() => onAdd(food)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

const styles = {
    card: {
        background: 'var(--bg-card)',
        borderRadius: '24px',
        overflow: 'hidden',
        transition: 'transform 0.3s, box-shadow 0.3s',
        border: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column'
    },
    imageContainer: {
        height: '220px',
        position: 'relative',
        overflow: 'hidden'
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s'
    },
    category: {
        position: 'absolute',
        top: '15px',
        left: '15px',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(4px)',
        padding: '6px 12px',
        borderRadius: '8px',
        fontSize: '0.75rem',
        fontWeight: '600',
        color: 'white',
        textTransform: 'uppercase'
    },
    content: {
        padding: '20px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '10px'
    },
    title: {
        fontSize: '1.2rem',
        fontWeight: '700',
        color: 'var(--text-main)',
        margin: 0
    },
    price: {
        fontSize: '1.1rem',
        fontWeight: '700',
        color: 'var(--primary)'
    },
    desc: {
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        marginBottom: '20px',
        flex: 1
    },
    btn: {
        width: '100%'
    }
};

export default FoodCard;
