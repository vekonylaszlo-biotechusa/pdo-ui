import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../src/button";
import { GlassButton } from "../src/glass-button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "../src/card";
import { Input } from "../src/input";

const meta = {
  title: "Example/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardPanel>
        <div className="flex flex-col gap-4">
          <Input placeholder="Name of your project" type="text" />
        </div>
      </CardPanel>
      <CardFooter>
        <GlassButton className="w-full" type="submit">
          Deploy
        </GlassButton>
      </CardFooter>
    </Card>
  ),
};

export const Inset: Story = {
  render: () => (
    <Card variant="inset" className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardPanel>
        <div className="flex flex-col gap-4">
          <Input placeholder="Name of your project" type="text" />
        </div>
      </CardPanel>
      <CardFooter>
        <GlassButton className="w-full" type="submit">
          Deploy
        </GlassButton>
      </CardFooter>
    </Card>
  ),
};

export const Dark: Story = {
  render: () => (
    <Card variant="dark" className="w-full max-w-xs gap-3">
      <CardHeader>
        <CardTitle>Holloway Demo</CardTitle>
        <CardDescription>in 11m</CardDescription>
      </CardHeader>
      <CardPanel>
        <a href="https://meet.google.com">meet.google.com/mjb-rggr-pah</a>
      </CardPanel>
      <CardFooter className="gap-2">
        <Button variant="secondary" className="flex-1">
          Plan a convo
        </Button>
        <Button variant="secondary" className="flex-1">
          Help me prep
        </Button>
      </CardFooter>
    </Card>
  ),
};
