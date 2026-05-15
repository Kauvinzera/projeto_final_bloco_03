function Footer() {

    let data = new Date().getFullYear();
    return(
        <>
        <div className="w-full flex justify-center bg-emerald-600 text-white">
            <p className="text-xl font-bold">
                SouthAmericaFarma | Copyright: {data}
            </p>
        </div>
        </>
    )
}

export default Footer