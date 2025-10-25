class WSClient extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            error: null,
            isLoaded: false,
            msg: ""
        };
    }

    componentDidMount() {
        this.wsocket = new WebSocket("ws://localhost:8081/timer");
        this.wsocket.onmessage = (evt) => this.onMessage(evt);
        this.wsocket.onerror = (evt) => this.onError(evt);
    }

    onMessage(evt) {
        console.log("in onMessage", evt);
        this.setState({isLoaded: true, msg: evt.data});
    }

    onError(evt) {
        console.error("in onError", evt);
        this.setState({error: evt});
    }

    render() {
        console.log("Rendering...");
        const {error, isLoaded, msg} = this.state;
        if (error) {
            return <div>Error: {error.message}</div>;
        } else if (!isLoaded) {
            return <div>Loading...</div>;
        } else {
            return (
                <div>
                    <div>
                        <h1>The server status is:</h1>
                        <p>
                            {msg}
                        </p>
                    </div>
                </div>
            );
        }
    }
}

ReactDOM.render(
    <WSClient />,
    document.getElementById('timer')
);

