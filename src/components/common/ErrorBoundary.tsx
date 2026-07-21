import { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "../common/Button";
import { reportError } from "../../lib/observability";
interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}
interface State {
  hasError: boolean;
  error?: Error;
}
export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };
  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    reportError(error, { componentStack: errorInfo.componentStack });
  }
  private handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.reload();
  };
  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-primary p-6 text-center text-secondary antialiased">
          {" "}
          <div className="flex max-w-md flex-col items-center gap-6 rounded-2xl border border-white/[0.08] bg-[#111315] p-8 shadow-sm">
            {" "}
            <div className="grid size-12 place-items-center rounded-full bg-red-500/10 text-red-500">
              {" "}
              <AlertTriangle size={24} />{" "}
            </div>{" "}
            <div>
              {" "}
              <h2 className="mb-2 text-xl font-bold text-primary">
                Something went wrong
              </h2>{" "}
              <p className="text-sm text-muted">
                {" "}
                An unexpected error occurred. Our engineering team has been
                notified.{" "}
              </p>{" "}
            </div>{" "}
            <Button
              onClick={this.handleReset}
              icon={<RefreshCcw size={16} />}
              className="w-full"
            >
              {" "}
              Reload Application{" "}
            </Button>{" "}
          </div>{" "}
        </div>
      );
    }
    return this.props.children;
  }
}
