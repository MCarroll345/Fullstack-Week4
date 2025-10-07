export default function MyButton(props) {
    return (
        <div style={{ margin: '10px' }}>
            <button onClick={props.onClick}>
                {props.myName} Clicked {props.count} times
            </button>
        </div>
    );
}