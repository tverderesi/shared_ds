import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonIcon, buttonClass, CountedButton, FormRoot, InputField, TextAreaField } from "../src/hiworld/controls";

const meta = {
  title: "App compatibility/HiWorld controls",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Form and button HTML from HiWorld. The consumer supplies the existing theme CSS, form controls, routing, and handlers." } } },
} satisfies Meta;
export default meta;

export const FormAndAction: StoryObj<typeof meta> = {
  render: () => (
    <FormRoot onSubmit={event => event.preventDefault()}>
      <InputField label="Email" renderInput={props => <input {...props} type="email" name="email" required />} />
      <TextAreaField renderTextArea={props => <textarea {...props} aria-label="Comment" name="comment" />} />
      <CountedButton count={0} color="red">
        <button type="button" className={buttonClass({ color: "red", icon: "heart" })} aria-label="Like">
          <ButtonIcon name="heart" />
        </button>
      </CountedButton>
    </FormRoot>
  ),
};
