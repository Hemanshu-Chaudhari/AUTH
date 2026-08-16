import user from "../model/user.js";

 export const registerUser = async (req, res) => {
    const {name , email , password} = req.body;
    const data = await user.create({
        name,
        email,
        password
    })
    res.status(201).json(data);
    data.save();
}

export const loginUser = async (req, res) => {
    const {email , password} = req.body;
    const data = await user.findOne({email});
    if (!data) {
        return res.status(404).json({message: "User not found"});
    }
    res.status(200).json(data);
}