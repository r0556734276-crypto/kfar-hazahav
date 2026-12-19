import { Component, inject } from '@angular/core';
import { OrdersService } from '../../../../core/services/orders.service';
import { OrderCard } from '../order-card/order-card';
import { GameActionsService } from '../../../../core/services/game-actions';
import { Order } from '../../../../core/models/order.model';
import { TreeNeeds } from '../tree-needs/tree-needs';

@Component({
  imports: [OrderCard, TreeNeeds],
  selector: 'app-orders-panel',
  templateUrl: './orders-panel.html',
  styleUrl: './orders-panel.scss'
})
export class OrdersPanel {
  private readonly orders = inject(OrdersService);
  private readonly actions = inject(GameActionsService);

  list() {
    return this.orders.orders();
  }

  /** האם יש במחסן את כל הפריטים של ההזמנה */
  isReady(id: string): boolean {
    return this.orders.shippable().includes(id);
  }

  /** מקבל את ה-id מהכרטיס ומבקש את המשלוח */
  ship(id: string): void {
    this.actions.run({ type: 'ship', orderId: id });
  }

  openId: string | null = null;

  toggle(id: string): void {
    this.openId = this.openId === id ? null : id;
  }

  tree(order: Order) {
    return this.orders.needsForOrder(order);
  }
}
