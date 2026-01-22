import { NotificationPayload } from "../types/index";
declare class NotificationService {
    sendEmailNotification(payload: NotificationPayload): Promise<any>;
    private getEmailTemplate;
    private getEmailSubject;
    private renderTemplate;
    private getDefaultTemplate;
    retryFailedNotifications(): Promise<any>;
}
declare const _default: NotificationService;
export default _default;
//# sourceMappingURL=NotificationService.d.ts.map