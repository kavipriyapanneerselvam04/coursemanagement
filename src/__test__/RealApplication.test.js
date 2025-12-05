
import {render,screen} from "@testing-library/react"
import RealApplication from "../Input/RealApplication";
test("Page is Render",()=>
{
    render(<RealApplication/>)
    expect(screen.findAllByText(/Login/)).toBeIntTheDocument();
})