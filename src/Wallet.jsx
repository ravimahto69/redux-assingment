import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Wallet.css";

const Wallet = () => {
  const [amount, setAmount] = useState(0);
  const dispatch = useDispatch(0);

  const changeAmount = useSelector((state) => state.amount);
  return (
    <div className="wallet">
      <div className="main">
        <div>
          <h1 className="heading">Wallet</h1>
          <h2 className="balance">Your Balance : {changeAmount}</h2>
        </div>

        <input
          type="number"
          placeholder="Enter your amount"
          value={amount}
          onChange={(e) => setAmount(parseInt(e.target.value))}
        ></input>
        <br />
        <div className="btns">
          <button className="one"
            onClick={() => {
              dispatch({ type: "DEPOSIT", payload: amount });
              setAmount(0);
            }}
          >
            Deposit
          </button>
          <button className="two"
            onClick={() => {
              dispatch({ type: "WITHDRAW", payload: amount });
              setAmount(0);
            }}
          >
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
