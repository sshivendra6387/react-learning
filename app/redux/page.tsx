'use client';
import { decrement, increment } from "@/redux/feature/counter/counterSlice";
import type { RootState } from "@/redux/store"
import { useDispatch, useSelector } from "react-redux"
import styles from './redux.module.scss'

const Page = () => {
    const dispatch = useDispatch()
    const counter = useSelector((state: RootState) => state.counter.value);
    console.log('hello')
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Redux Counter</h1>
                <p className={styles.subtitle}>State Management Demo</p>

                <div className={styles.counterDisplay}>
                    <span className={styles.counterValue}>{counter}</span>
                </div>

                <div className={styles.buttonGroup}>
                    <button
                        className={styles.decrementButton}
                        onClick={() => dispatch(decrement())}
                    >
                        − Decrement
                    </button>
                    <button
                        className={styles.incrementButton}
                        onClick={() => dispatch(increment())}
                    >
                        + Increment
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Page