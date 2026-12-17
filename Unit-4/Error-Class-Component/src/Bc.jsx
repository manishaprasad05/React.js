//Buggy Component
function BC()
{
    throw new Error("Something wrong in BC");
    return(
        <h2>Student Information</h2>
    );
}
export default BC